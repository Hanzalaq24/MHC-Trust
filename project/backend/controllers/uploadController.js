import pool from '../db/pool.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function uploadDocument(req, res) {
  try {
    const { case_id } = req.params;

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const caseCheck = await pool.query('SELECT id FROM cases WHERE id = $1', [case_id]);
    if (caseCheck.rows.length === 0) {
      // Clean up uploaded file if case does not exist
      if (req.file.path && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(404).json({ error: 'Case not found' });
    }

    const file_url = `/uploads/${req.file.filename}`;
    const file_name = req.body.file_name || req.file.originalname;
    const file_type = req.body.file_type || 'Other';

    const result = await pool.query(
      'INSERT INTO documents (case_id, file_url, file_name, file_type) VALUES ($1, $2, $3, $4) RETURNING *',
      [case_id, file_url, file_name, file_type]
    );

    res.status(201).json({ document: result.rows[0] });
  } catch (err) {
    console.error('Upload document error:', err);
    // Cleanup file in case of error
    if (req.file && req.file.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function listDocuments(req, res) {
  try {
    const { case_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM documents WHERE case_id = $1 ORDER BY uploaded_at DESC',
      [case_id]
    );

    res.json({ documents: result.rows });
  } catch (err) {
    console.error('List documents error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function deleteDocument(req, res) {
  try {
    const { id } = req.params;
    const docQuery = await pool.query('SELECT * FROM documents WHERE id = $1', [id]);
    if (docQuery.rows.length === 0) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const doc = docQuery.rows[0];

    // Delete from database
    await pool.query('DELETE FROM documents WHERE id = $1', [id]);

    // Delete local file from disk
    if (doc.file_url && doc.file_url.startsWith('/uploads/')) {
      const fileName = doc.file_url.replace('/uploads/', '');
      const filePath = path.join(__dirname, '..', 'uploads', fileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.json({ message: 'Document deleted', id: doc.id });
  } catch (err) {
    console.error('Delete document error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
