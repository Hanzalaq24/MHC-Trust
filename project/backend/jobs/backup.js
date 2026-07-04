import pool from '../db/pool.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function monthlyBackup() {
  const now = new Date();
  const month = `${now.getFullYear()}_${String(now.getMonth() + 1).padStart(2, '0')}`;
  const backupDir = path.join(__dirname, '..', 'backups', month);

  console.log(`[Backup] Starting monthly backup for ${month}`);

  fs.mkdirSync(backupDir, { recursive: true });

  const cases = await pool.query('SELECT * FROM cases ORDER BY created_at');
  const users = await pool.query('SELECT id, name, email, role, phone, created_at FROM users');
  const documents = await pool.query('SELECT * FROM documents');
  const quotes = await pool.query('SELECT * FROM quotes');
  const commissions = await pool.query('SELECT * FROM commission');
  const auditLog = await pool.query('SELECT * FROM audit_log ORDER BY timestamp');
  const archives = await pool.query('SELECT * FROM archive_metadata');

  const backupData = {
    timestamp: now.toISOString(),
    month,
    counts: {
      cases: cases.rows.length,
      users: users.rows.length,
      documents: documents.rows.length,
      quotes: quotes.rows.length,
      commissions: commissions.rows.length,
      audit_entries: auditLog.rows.length,
      archives: archives.rows.length
    },
    data: {
      cases: cases.rows,
      users: users.rows,
      documents: documents.rows,
      quotes: quotes.rows,
      commissions: commissions.rows,
      audit_log: auditLog.rows,
      archives: archives.rows
    }
  };

  const jsonPath = path.join(backupDir, `mhc_backup_${month}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(backupData, null, 2));

  const summaryPath = path.join(backupDir, `mhc_summary_${month}.txt`);
  const summary = [
    `MHC Trust Monthly Backup`,
    `========================`,
    `Date: ${now.toISOString()}`,
    `Month: ${month}`,
    ``,
    `Data Counts:`,
    `  Cases:        ${backupData.counts.cases}`,
    `  Users:        ${backupData.counts.users}`,
    `  Documents:    ${backupData.counts.documents}`,
    `  Quotes:       ${backupData.counts.quotes}`,
    `  Commissions:  ${backupData.counts.commissions}`,
    `  Audit entries:${backupData.counts.audit_entries}`,
    `  Archives:     ${backupData.counts.archives}`,
    ``,
    `Backup file: ${jsonPath}`,
    `Size: ${(fs.statSync(jsonPath).size / 1024).toFixed(1)} KB`
  ].join('\n');

  fs.writeFileSync(summaryPath, summary);

  console.log(`[Backup] Complete. ${cases.rows.length} cases saved.`);
  console.log(`[Backup] File: ${jsonPath}`);

  return {
    path: jsonPath,
    summary: backupData.counts
  };
}
