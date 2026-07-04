import 'dotenv/config';
import pool from './db/pool.js';
import { archiveOldCases } from './jobs/archive.js';

async function testArchive() {
  console.log('🧪 Starting Archive System Verification...\n');

  try {
    // 1. Insert a mock case older than 6 months (7 months ago)
    const sevenMonthsAgo = new Date();
    sevenMonthsAgo.setMonth(sevenMonthsAgo.getMonth() - 7);

    console.log('1️⃣ Creating mock case older than 6 months...');
    const caseResult = await pool.query(
      `INSERT INTO cases (applicant_name, status, created_at)
       VALUES ($1, $2, $3) RETURNING *`,
      ['Old Patient Archive Test', 'approved', sevenMonthsAgo]
    );
    const mockCase = caseResult.rows[0];
    const caseId = mockCase.id;
    console.log(`  ✓ Mock case created with ID: ${caseId}, status: 'approved', created_at: ${mockCase.created_at}`);

    // 2. Insert mock document associated with this case
    console.log('2️⃣ Creating mock document for the case...');
    const docResult = await pool.query(
      `INSERT INTO documents (case_id, file_url, file_name, file_type)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [caseId, '/uploads/mock-archive-file.txt', 'mock-archive-file.txt', 'Prescription']
    );
    console.log(`  ✓ Mock document created with ID: ${docResult.rows[0].id}`);

    // 3. Execute archival job
    console.log('3️⃣ Running archive job...');
    const archiveResult = await archiveOldCases();
    console.log('  ✓ Archive result:', archiveResult);

    // 4. Verify case is archived
    console.log('\n4️⃣ Verifying archival results in DB...');
    
    // Check if the case is deleted from cases table
    const caseCheck = await pool.query('SELECT * FROM cases WHERE id = $1', [caseId]);
    if (caseCheck.rows.length === 0) {
      console.log('  ✓ Case successfully removed from active cases table');
    } else {
      throw new Error('Case still exists in cases table!');
    }

    // Check if document is deleted from documents table
    const docCheck = await pool.query('SELECT * FROM documents WHERE case_id = $1', [caseId]);
    if (docCheck.rows.length === 0) {
      console.log('  ✓ Associated documents removed from active documents table');
    } else {
      throw new Error('Documents still exist for the archived case!');
    }

    // Check if metadata is added in archive_metadata table
    const archiveCheck = await pool.query('SELECT * FROM archive_metadata WHERE case_id = $1', [caseId]);
    if (archiveCheck.rows.length > 0) {
      const meta = archiveCheck.rows[0];
      console.log('  ✓ Metadata record successfully found in archive_metadata table:');
      console.log('    Archive Path:', meta.archive_path);
      console.log('    Applicant Name:', meta.applicant_name);
      const caseDataObj = typeof meta.case_data === 'string' ? JSON.parse(meta.case_data) : meta.case_data;
      console.log('    Case Data JSON preview (ID):', caseDataObj.id);
    } else {
      throw new Error('No metadata record found in archive_metadata table!');
    }

    console.log('\n⭐ ALL ARCHIVE TESTS PASSED SUCCESSFULLY! ⭐');

  } catch (err) {
    console.error('❌ Archive test failed:', err.message);
  } finally {
    await pool.end();
  }
}

testArchive();
