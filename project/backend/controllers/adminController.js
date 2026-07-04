import pool from '../db/pool.js';

export async function getDashboard(req, res) {
  try {
    const [total, pending, approved, rejected, underReview, completed] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM cases'),
      pool.query("SELECT COUNT(*) FROM cases WHERE status = 'pending'"),
      pool.query("SELECT COUNT(*) FROM cases WHERE status = 'approved'"),
      pool.query("SELECT COUNT(*) FROM cases WHERE status = 'rejected'"),
      pool.query("SELECT COUNT(*) FROM cases WHERE status = 'under_review'"),
      pool.query("SELECT COUNT(*) FROM cases WHERE status = 'completed'")
    ]);

    const recentCases = await pool.query(
      `SELECT c.id, c.applicant_name, c.status, c.created_at, u.name AS doctor_name
       FROM cases c
       LEFT JOIN users u ON c.assigned_doctor_id = u.id
       ORDER BY c.created_at DESC LIMIT 10`
    );

    const userCount = await pool.query('SELECT COUNT(*) FROM users');

    res.json({
      stats: {
        total: Number(total.rows[0].count),
        pending: Number(pending.rows[0].count),
        approved: Number(approved.rows[0].count),
        rejected: Number(rejected.rows[0].count),
        under_review: Number(underReview.rows[0].count),
        completed: Number(completed.rows[0].count),
        total_users: Number(userCount.rows[0].count)
      },
      recent_cases: recentCases.rows
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function listUsers(req, res) {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC'
    );
    res.json({ users: result.rows });
  } catch (err) {
    console.error('List users error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function createUser(req, res) {
  try {
    const bcrypt = await import('bcryptjs');
    const { name, email, password, role, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const validRoles = ['admin', 'staff', 'doctor'];
    if (role && !validRoles.includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const passwordHash = await bcrypt.default.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (name, email, password_hash, role, phone) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role, phone, created_at',
      [name, email, passwordHash, role || 'staff', phone || null]
    );

    res.status(201).json({ user: result.rows[0] });
  } catch (err) {
    console.error('Create user error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function updateUser(req, res) {
  try {
    const { id } = req.params;
    const { name, email, role, phone } = req.body;

    const existing = await pool.query('SELECT id FROM users WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updates = [];
    const params = [];
    let paramIndex = 1;

    if (name) { updates.push(`name = $${paramIndex++}`); params.push(name); }
    if (email) { updates.push(`email = $${paramIndex++}`); params.push(email); }
    if (role) { updates.push(`role = $${paramIndex++}`); params.push(role); }
    if (phone !== undefined) { updates.push(`phone = $${paramIndex++}`); params.push(phone); }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updates.push('updated_at = NOW()');
    params.push(id);

    const result = await pool.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramIndex} RETURNING id, name, email, role, phone, created_at`,
      params
    );

    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
