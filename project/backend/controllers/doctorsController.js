import pool from '../db/pool.js';
import bcrypt from 'bcryptjs';

export async function listDoctors(req, res) {
  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.email, u.phone, u.specialty, u.hospital_affiliation,
              CAST(u.commission_rate AS FLOAT) as commission_rate, u.is_active, u.is_paused, u.is_blocked, u.created_at,
              (SELECT COUNT(*)::int FROM cases WHERE assigned_doctor_id = u.id) AS total_cases,
              (SELECT COUNT(*)::int FROM cases WHERE assigned_doctor_id = u.id AND status = 'completed') AS completed_cases,
              (SELECT COALESCE(SUM(commission_amount), 0)::float FROM commission WHERE doctor_id = u.id) AS total_commission
       FROM users u
       WHERE u.role = 'doctor'
       ORDER BY u.created_at DESC`
    );
    res.json({ success: true, doctors: result.rows });
  } catch (err) {
    console.error('List doctors error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
}

export async function createDoctor(req, res) {
  try {
    const { name, email, password, phone, specialty, hospital_affiliation, commission_rate } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required' });
    }

    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ success: false, error: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role, phone, specialty, hospital_affiliation, commission_rate)
       VALUES ($1, $2, $3, 'doctor', $4, $5, $6, $7)
       RETURNING id, name, email, role, phone, specialty, hospital_affiliation, commission_rate, created_at`,
      [
        name,
        email,
        passwordHash,
        phone || null,
        specialty || 'General Medicine',
        hospital_affiliation || '',
        commission_rate !== undefined ? parseFloat(commission_rate) : 0.10
      ]
    );

    res.status(201).json({ success: true, doctor: result.rows[0] });
  } catch (err) {
    console.error('Create doctor error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
}

export async function updateDoctor(req, res) {
  try {
    const { id } = req.params;
    const { name, email, phone, specialty, hospital_affiliation, commission_rate, is_active, is_paused, is_blocked } = req.body;

    const existing = await pool.query('SELECT id FROM users WHERE id = $1 AND role = $2', [id, 'doctor']);
    if (existing.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Doctor not found' });
    }

    const updates = [];
    const params = [];
    let paramIndex = 1;

    if (name) { updates.push(`name = $${paramIndex++}`); params.push(name); }
    if (email) { updates.push(`email = $${paramIndex++}`); params.push(email); }
    if (phone !== undefined) { updates.push(`phone = $${paramIndex++}`); params.push(phone); }
    if (specialty !== undefined) { updates.push(`specialty = $${paramIndex++}`); params.push(specialty); }
    if (hospital_affiliation !== undefined) { updates.push(`hospital_affiliation = $${paramIndex++}`); params.push(hospital_affiliation); }
    if (commission_rate !== undefined) { updates.push(`commission_rate = $${paramIndex++}`); params.push(parseFloat(commission_rate)); }
    if (is_active !== undefined) { updates.push(`is_active = $${paramIndex++}`); params.push(is_active); }
    if (is_paused !== undefined) { updates.push(`is_paused = $${paramIndex++}`); params.push(is_paused); }
    if (is_blocked !== undefined) { updates.push(`is_blocked = $${paramIndex++}`); params.push(is_blocked); }

    if (updates.length === 0) {
      return res.status(400).json({ success: false, error: 'No fields to update' });
    }

    updates.push('updated_at = NOW()');
    params.push(id);

    const result = await pool.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramIndex}
       RETURNING id, name, email, role, phone, specialty, hospital_affiliation, commission_rate, is_active, is_paused, is_blocked, created_at`,
      params
    );

    res.json({ success: true, doctor: result.rows[0] });
  } catch (err) {
    console.error('Update doctor error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
}

export async function deleteDoctor(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM users WHERE id = $1 AND role = $2 RETURNING id', [id, 'doctor']);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Doctor not found' });
    }

    res.json({ success: true, message: 'Doctor deleted', id: result.rows[0].id });
  } catch (err) {
    console.error('Delete doctor error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
}
