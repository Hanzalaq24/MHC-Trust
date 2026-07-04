import bcrypt from 'bcryptjs';
import pool from './db/pool.js';

async function seed() {
  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', ['admin@mhctrust.org']);
    if (existing.rows.length === 0) {
      const hash = await bcrypt.hash('admin_password_2026_mhc', 10);
      await pool.query(
        'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
        ['MHC Admin', 'admin@mhctrust.org', hash, 'admin']
      );
      console.log('✓ Seeded default admin user successfully!');
    } else {
      console.log('✓ Admin user already exists.');
    }
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  } finally {
    await pool.end();
  }
}

seed();
