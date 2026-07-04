import pool from '../db/pool.js';

export async function submitCase(req, res) {
  try {
    const {
      applicant_name, aadhaar, phone, address, photo_url,
      medical_reason, family_adults, family_women, family_children,
      earning_members, monthly_income, housing_type, monthly_rent,
      zakat_eligible, prev_mhc_aid
    } = req.body;

    if (!applicant_name) {
      return res.status(400).json({ error: 'Applicant name is required' });
    }

    const total = (Number(family_adults) || 0) + (Number(family_women) || 0) + (Number(family_children) || 0);

    const result = await pool.query(
      `INSERT INTO cases (
        applicant_name, aadhaar, phone, address, photo_url,
        medical_reason, family_adults, family_women, family_children,
        total_family_members, earning_members, monthly_income,
        housing_type, monthly_rent, zakat_eligible, prev_mhc_aid
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
      RETURNING *`,
      [
        applicant_name, aadhaar || null, phone || null, address || null,
        photo_url || null, medical_reason || null,
        family_adults || 0, family_women || 0, family_children || 0,
        total, earning_members || 0, monthly_income || 0,
        housing_type || null, monthly_rent || 0,
        zakat_eligible || false, prev_mhc_aid || false
      ]
    );

    const caseData = result.rows[0];

    await pool.query(
      'INSERT INTO audit_log (case_id, action, details) VALUES ($1, $2, $3)',
      [caseData.id, 'case_submitted', 'Application submitted via public form']
    );

    res.status(201).json({ case: caseData });
  } catch (err) {
    console.error('Submit case error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function listCases(req, res) {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    const conditions = [];
    const params = [];
    let paramIndex = 1;

    if (status) {
      conditions.push(`c.status = $${paramIndex++}`);
      params.push(status);
    }
    if (search) {
      conditions.push(`(c.applicant_name ILIKE $${paramIndex} OR c.phone ILIKE $${paramIndex})`);
      params.push(`%${search}%`);
      paramIndex++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM cases c ${whereClause}`,
      params
    );
    const total = Number(countResult.rows[0].count);

    params.push(Number(limit), offset);
    const result = await pool.query(
      `SELECT c.*, u.name AS doctor_name
       FROM cases c
       LEFT JOIN users u ON c.assigned_doctor_id = u.id
       ${whereClause}
       ORDER BY c.created_at DESC
       LIMIT $${paramIndex++} OFFSET $${paramIndex}`,
      params
    );

    res.json({
      cases: result.rows,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit))
    });
  } catch (err) {
    console.error('List cases error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getCase(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT c.*, u.name AS doctor_name
       FROM cases c
       LEFT JOIN users u ON c.assigned_doctor_id = u.id
       WHERE c.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }

    const docs = await pool.query(
      'SELECT * FROM documents WHERE case_id = $1 ORDER BY uploaded_at DESC',
      [id]
    );

    const audit = await pool.query(
      `SELECT a.*, u.name AS user_name
       FROM audit_log a
       LEFT JOIN users u ON a.user_id = u.id
       WHERE a.case_id = $1
       ORDER BY a.timestamp DESC`,
      [id]
    );

    res.json({
      case: result.rows[0],
      documents: docs.rows,
      audit: audit.rows
    });
  } catch (err) {
    console.error('Get case error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function updateCase(req, res) {
  try {
    const { id } = req.params;
    const {
      status, assigned_doctor_id, officer_name,
      applicant_name, phone, address, medical_reason
    } = req.body;

    const existing = await pool.query('SELECT id FROM cases WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }

    const updates = [];
    const params = [];
    let paramIndex = 1;

    if (status) { updates.push(`status = $${paramIndex++}`); params.push(status); }
    if (assigned_doctor_id !== undefined) { updates.push(`assigned_doctor_id = $${paramIndex++}`); params.push(assigned_doctor_id); }
    if (officer_name) { updates.push(`officer_name = $${paramIndex++}`); params.push(officer_name); }
    if (applicant_name) { updates.push(`applicant_name = $${paramIndex++}`); params.push(applicant_name); }
    if (phone) { updates.push(`phone = $${paramIndex++}`); params.push(phone); }
    if (address) { updates.push(`address = $${paramIndex++}`); params.push(address); }
    if (medical_reason) { updates.push(`medical_reason = $${paramIndex++}`); params.push(medical_reason); }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updates.push(`updated_at = NOW()`);
    params.push(id);

    const result = await pool.query(
      `UPDATE cases SET ${updates.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      params
    );

    const action = status ? `status_changed_to_${status}` : 'case_updated';
    const details = status ? `Status changed to ${status}` : 'Case details updated';

    await pool.query(
      'INSERT INTO audit_log (case_id, action, user_id, details) VALUES ($1, $2, $3, $4)',
      [id, action, req.user?.id || null, details]
    );

    res.json({ case: result.rows[0] });
  } catch (err) {
    console.error('Update case error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function deleteCase(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM cases WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }

    res.json({ message: 'Case deleted', id: result.rows[0].id });
  } catch (err) {
    console.error('Delete case error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getPublicCase(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT c.id, c.applicant_name, c.phone, c.address, c.photo_url,
              c.medical_reason, c.family_adults, c.family_women, c.family_children,
              c.total_family_members, c.earning_members, c.monthly_income,
              c.housing_type, c.monthly_rent, c.zakat_eligible, c.prev_mhc_aid,
              c.status, c.created_at
       FROM cases c
       WHERE c.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }

    const docs = await pool.query(
      'SELECT * FROM documents WHERE case_id = $1 ORDER BY uploaded_at DESC',
      [id]
    );

    res.json({
      case: result.rows[0],
      documents: docs.rows
    });
  } catch (err) {
    console.error('Get public case error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

