import pool from '../db/pool.js';

export async function getMyCases(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    const conditions = ['c.assigned_doctor_id = $1'];
    const params = [req.user.id];
    let paramIndex = 2;

    if (status) {
      conditions.push(`c.status = $${paramIndex++}`);
      params.push(status);
    }

    const whereClause = `WHERE ${conditions.join(' AND ')}`;

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM cases c ${whereClause}`,
      params
    );
    const total = Number(countResult.rows[0].count);

    params.push(Number(limit), offset);
    const result = await pool.query(
      `SELECT c.* FROM cases c ${whereClause} ORDER BY c.created_at DESC LIMIT $${paramIndex++} OFFSET $${paramIndex}`,
      params
    );

    res.json({
      cases: result.rows,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit))
    });
  } catch (err) {
    console.error('Doctor cases error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function updateCaseStatus(req, res) {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const validStatuses = ['under_review', 'approved', 'rejected', 'completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const existing = await pool.query(
      'SELECT id, assigned_doctor_id FROM cases WHERE id = $1',
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }

    if (existing.rows[0].assigned_doctor_id !== req.user.id) {
      return res.status(403).json({ error: 'Case not assigned to you' });
    }

    const result = await pool.query(
      'UPDATE cases SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );

    await pool.query(
      'INSERT INTO audit_log (case_id, action, user_id, details) VALUES ($1, $2, $3, $4)',
      [id, `doctor_${status}`, req.user.id, notes || `Status changed to ${status}`]
    );

    res.json({ case: result.rows[0] });
  } catch (err) {
    console.error('Doctor update case error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getCaseHistory(req, res) {
  try {
    const { id } = req.params;

    const caseCheck = await pool.query(
      'SELECT id FROM cases WHERE id = $1 AND assigned_doctor_id = $2',
      [id, req.user.id]
    );

    if (caseCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found or not assigned to you' });
    }

    const result = await pool.query(
      `SELECT a.*, u.name AS user_name
       FROM audit_log a
       LEFT JOIN users u ON a.user_id = u.id
       WHERE a.case_id = $1
       ORDER BY a.timestamp DESC`,
      [id]
    );

    res.json({ history: result.rows });
  } catch (err) {
    console.error('Case history error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
