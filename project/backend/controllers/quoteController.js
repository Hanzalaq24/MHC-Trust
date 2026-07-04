import pool from '../db/pool.js';

export async function submitQuote(req, res) {
  try {
    const { id: doctorId } = req.user;
    const { caseId, price, notes } = req.body;

    if (!caseId || !price) {
      return res.status(400).json({ error: 'Case ID and price are required' });
    }

    if (Number(price) <= 0) {
      return res.status(400).json({ error: 'Price must be greater than zero' });
    }

    const caseCheck = await pool.query(
      'SELECT id, assigned_doctor_id FROM cases WHERE id = $1',
      [caseId]
    );

    if (caseCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }

    if (caseCheck.rows[0].assigned_doctor_id !== doctorId) {
      return res.status(403).json({ error: 'Case not assigned to you' });
    }

    const result = await pool.query(
      `INSERT INTO quotes (case_id, doctor_id, quoted_price, notes)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (case_id, doctor_id)
       DO UPDATE SET quoted_price = $3, notes = $4, submitted_at = NOW()
       RETURNING *`,
      [caseId, doctorId, Number(price), notes || null]
    );

    await pool.query(
      'INSERT INTO audit_log (case_id, action, user_id, details) VALUES ($1, $2, $3, $4)',
      [caseId, 'quote_submitted', doctorId, `Quote: ₹${Number(price).toLocaleString()}`]
    );

    res.status(201).json({ quote: result.rows[0] });
  } catch (err) {
    console.error('Submit quote error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getCaseQuotes(req, res) {
  try {
    const { caseId } = req.params;

    const result = await pool.query(
      `SELECT q.*, u.name AS doctor_name, u.email AS doctor_email
       FROM quotes q
       JOIN users u ON q.doctor_id = u.id
       WHERE q.case_id = $1
       ORDER BY q.quoted_price ASC`,
      [caseId]
    );

    const lowest = result.rows.length > 0 ? result.rows[0].id : null;

    res.json({
      quotes: result.rows,
      lowest_quote_id: lowest
    });
  } catch (err) {
    console.error('Get quotes error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function assignFromQuote(req, res) {
  try {
    const { quoteId } = req.params;

    const quoteResult = await pool.query(
      'SELECT * FROM quotes WHERE id = $1',
      [quoteId]
    );

    if (quoteResult.rows.length === 0) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    const quote = quoteResult.rows[0];

    await pool.query(
      'UPDATE cases SET assigned_doctor_id = $1, status = $2, updated_at = NOW() WHERE id = $3',
      [quote.doctor_id, 'approved', quote.case_id]
    );

    const commission = Number(quote.quoted_price) * 0.10;
    await pool.query(
      `INSERT INTO commission (case_id, doctor_id, quoted_price, commission_amount, status)
       VALUES ($1, $2, $3, $4, 'pending')`,
      [quote.case_id, quote.doctor_id, quote.quoted_price, commission]
    );

    await pool.query(
      'INSERT INTO audit_log (case_id, action, user_id, details) VALUES ($1, $2, $3, $4)',
      [quote.case_id, 'quote_assigned', req.user.id, `Assigned to quote #${quoteId} (₹${Number(quote.quoted_price).toLocaleString()})`]
    );

    res.json({ message: 'Quote assigned, commission created', commission_amount: commission });
  } catch (err) {
    console.error('Assign quote error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
