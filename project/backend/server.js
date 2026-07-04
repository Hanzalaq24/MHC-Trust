import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from './db/pool.js';
import authRoutes from './routes/auth.js';
import caseRoutes from './routes/cases.js';
import adminRoutes from './routes/admin.js';
import doctorRoutes from './routes/doctor.js';
import uploadRoutes from './routes/upload.js';
import quoteRoutes from './routes/quotes.js';
import commissionRoutes from './routes/commission.js';
import analyticsRoutes from './routes/analytics.js';
import doctorsRoutes from './routes/doctors.js';
import { archiveOldCases, getArchiveMetadata } from './jobs/archive.js';
import { monthlyBackup } from './jobs/backup.js';
import { authenticate, authorize } from './middleware/auth.js';
import cron from 'node-cron';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const requestedPort = Number(process.env.PORT || 4000);
const port = Number.isNaN(requestedPort) ? 4000 : requestedPort;

app.use(helmet());
app.use(
  cors({
    origin: [
      'http://localhost:5173', 'http://127.0.0.1:5173',
      'http://localhost:5174', 'http://127.0.0.1:5174',
      'http://localhost:3000', 'http://127.0.0.1:3000'
    ],
    credentials: true
  })
);
app.use(morgan('dev'));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'mhc-backend' });
});

app.get('/api/health', async (_req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ ok: true, database: 'connected', time: result.rows[0].now });
  } catch (error) {
    res.status(503).json({ ok: false, database: 'disconnected', error: error.message });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/doctor', doctorRoutes);
app.use('/api/doctors', doctorsRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/commissions', commissionRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/api/archive', authenticate, authorize('admin'), getArchiveMetadata);
app.post('/api/archive/run', authenticate, authorize('admin'), async (_req, res) => {
  try {
    const result = await archiveOldCases();
    res.json({ message: `Archived ${result.archived} cases`, ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/backup/run', authenticate, authorize('admin'), async (_req, res) => {
  try {
    const result = await monthlyBackup();
    res.json({ message: 'Backup complete', ...result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Schedule monthly jobs: 1st of every month
// 1. Archive old cases (2:00 AM)
const archiveJob = cron.schedule('0 2 1 * *', async () => {
  console.log('[Cron] Triggering monthly archive old cases job...');
  try {
    const result = await archiveOldCases();
    console.log(`[Cron] Monthly archive completed: Archived ${result.archived} cases.`);
  } catch (err) {
    console.error('[Cron] Monthly archive failed:', err);
  }
});

// 2. Monthly backup (3:00 AM)
const backupJob = cron.schedule('0 3 1 * *', async () => {
  console.log('[Cron] Triggering monthly backup job...');
  try {
    const result = await monthlyBackup();
    console.log(`[Cron] Monthly backup completed successfully at: ${result.path}`);
  } catch (err) {
    console.error('[Cron] Monthly backup failed:', err);
  }
});

// Graceful shutdown to stop cron timers
process.on('SIGTERM', () => {
  console.log('[Shutdown] Stopping active cron jobs...');
  archiveJob.stop();
  backupJob.stop();
});

app.listen(port, () => {
  console.log(`MHC Backend listening on http://localhost:${port}`);
}).on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    const fallbackPort = port + 1;
    console.log(`Port ${port} in use, trying ${fallbackPort}`);
    app.listen(fallbackPort, () => {
      console.log(`MHC Backend listening on http://localhost:${fallbackPort}`);
    });
    return;
  }
  console.error(error);
});
