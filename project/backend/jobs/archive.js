import pool from '../db/pool.js';

export async function archiveOldCases() {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  console.log(`[Archive] Searching for cases older than ${sixMonthsAgo.toISOString()}`);

  const oldCases = await pool.query(
    `SELECT * FROM cases WHERE created_at < $1 AND status IN ('approved', 'rejected', 'completed')`,
    [sixMonthsAgo]
  );

  if (oldCases.rows.length === 0) {
    console.log('[Archive] No cases to archive');
    return { archived: 0 };
  }

  let archived = 0;
  for (const caseData of oldCases.rows) {
    try {
      const month = caseData.created_at.toISOString().slice(0, 7).replace('-', '_');
      const archivePath = `/archive/${month}/case_${caseData.id}`;

      await pool.query(
        `INSERT INTO archive_metadata (case_id, applicant_name, archive_path, case_data)
         VALUES ($1, $2, $3, $4)`,
        [caseData.id, caseData.applicant_name, archivePath, JSON.stringify(caseData)]
      );

      await pool.query('DELETE FROM documents WHERE case_id = $1', [caseData.id]);
      await pool.query('DELETE FROM audit_log WHERE case_id = $1', [caseData.id]);
      await pool.query('DELETE FROM quotes WHERE case_id = $1', [caseData.id]);
      await pool.query('DELETE FROM cases WHERE id = $1', [caseData.id]);

      archived++;
      console.log(`[Archive] Archived case #${caseData.id} (${caseData.applicant_name})`);
    } catch (err) {
      console.error(`[Archive] Failed to archive case #${caseData.id}:`, err.message);
    }
  }

  console.log(`[Archive] Done. Archived ${archived} cases.`);
  return { archived };
}

export async function getArchiveMetadata(req, res) {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    const conditions = [];
    const params = [];
    let paramIndex = 1;

    if (search) {
      conditions.push(`applicant_name ILIKE $${paramIndex++}`);
      params.push(`%${search}%`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM archive_metadata ${whereClause}`,
      params
    );
    const total = Number(countResult.rows[0].count);

    params.push(Number(limit), offset);
    const result = await pool.query(
      `SELECT * FROM archive_metadata ${whereClause} ORDER BY archived_date DESC LIMIT $${paramIndex++} OFFSET $${paramIndex}`,
      params
    );

    res.json({ archives: result.rows, total });
  } catch (err) {
    console.error('Get archive error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
