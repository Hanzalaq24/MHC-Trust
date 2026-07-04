import pool from '../db/pool.js';

export async function getCommissions(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    const conditions = [];
    const params = [];
    let paramIndex = 1;

    if (status) {
      conditions.push(`c.status = $${paramIndex++}`);
      params.push(status);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM commission c ${whereClause}`,
      params
    );
    const total = Number(countResult.rows[0].count);

    params.push(Number(limit), offset);
    const result = await pool.query(
      `SELECT co.*, u.name AS doctor_name, ca.applicant_name
       FROM commission co
       JOIN users u ON co.doctor_id = u.id
       JOIN cases ca ON co.case_id = ca.id
       ${whereClause}
       ORDER BY co.assigned_date DESC
       LIMIT $${paramIndex++} OFFSET $${paramIndex}`,
      params
    );

    const summary = await pool.query(
      `SELECT
         COUNT(*) as total,
         COALESCE(SUM(commission_amount), 0) as total_amount,
         COALESCE(SUM(CASE WHEN status = 'pending' THEN commission_amount ELSE 0 END), 0) as pending_amount,
         COALESCE(SUM(CASE WHEN status = 'received' THEN commission_amount ELSE 0 END), 0) as received_amount
       FROM commission`
    );

    res.json({
      commissions: result.rows,
      summary: summary.rows[0],
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit))
    });
  } catch (err) {
    console.error('Get commissions error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function markReceived(req, res) {
  try {
    const { id } = req.params;
    const { payment_method, receipt_number, notes } = req.body;

    const result = await pool.query(
      `UPDATE commission
       SET status = 'received',
           received_date = NOW(),
           payment_method = $1,
           receipt_number = $2,
           notes = $3
       WHERE id = $4 RETURNING *`,
      [payment_method || null, receipt_number || null, notes || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Commission not found' });
    }

    res.json({ commission: result.rows[0] });
  } catch (err) {
    console.error('Mark received error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
