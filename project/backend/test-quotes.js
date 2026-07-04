import 'dotenv/config';
import pool from './db/pool.js';
import { signToken } from './utils/tokens.js';

async function testQuoteSystem() {
  console.log('🧪 Starting Doctor Quote System Verification...\n');

  // Sign JWT tokens
  const adminToken = signToken({ userId: 1 });
  const doctorToken = signToken({ userId: 2 });
  console.log('🔑 Generated auth tokens for Admin (ID: 1) and Doctor (ID: 2)');

  try {
    // 1. Assign doctor 2 to case 1 first (so the doctor can submit a quote for it)
    console.log('1️⃣ Assigning doctor 2 to case 1...');
    await pool.query(
      'UPDATE cases SET assigned_doctor_id = $1, status = $2 WHERE id = $3',
      [2, 'under_review', 1]
    );
    console.log('  ✓ Case 1 assigned to doctor 2 for review.');

    // 2. Doctor submits a quote
    console.log('2️⃣ Doctor submitting a quote of ₹45,000 for case 1...');
    const submitRes = await fetch('http://localhost:4000/api/quotes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${doctorToken}`
      },
      body: JSON.stringify({
        caseId: 1,
        price: 45000,
        notes: 'Test quote for surgery procedure'
      })
    });

    if (!submitRes.ok) {
      const err = await submitRes.json();
      throw new Error(`Quote submission failed: ${JSON.stringify(err)}`);
    }
    const submitData = await submitRes.json();
    console.log('  ✓ Quote submitted successfully:', submitData);

    const quoteId = submitData.quote.id;

    // 3. Admin fetches all quotes for case 1
    console.log('3️⃣ Admin fetching all quotes for case 1...');
    const getRes = await fetch('http://localhost:4000/api/quotes/case/1', {
      headers: {
        'Authorization': `Bearer ${adminToken}`
      }
    });

    if (!getRes.ok) {
      const err = await getRes.json();
      throw new Error(`Failed to fetch quotes: ${JSON.stringify(err)}`);
    }
    const getData = await getRes.json();
    console.log('  ✓ Received quotes list:', getData);

    // 4. Admin assigns the quote
    console.log(`4️⃣ Admin assigning quote ID ${quoteId} to case 1...`);
    const assignRes = await fetch(`http://localhost:4000/api/quotes/assign/${quoteId}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${adminToken}`
      }
    });

    if (!assignRes.ok) {
      const err = await assignRes.json();
      throw new Error(`Failed to assign quote: ${JSON.stringify(err)}`);
    }
    const assignData = await assignRes.json();
    console.log('  ✓ Quote assigned successfully:', assignData);

    // 5. Database Verification
    console.log('\n5️⃣ Performing database verification...');
    
    // Check case status is now approved and assigned_doctor_id matches
    const caseResult = await pool.query('SELECT status, assigned_doctor_id FROM cases WHERE id = 1');
    const caseRow = caseResult.rows[0];
    if (caseRow.status === 'approved' && caseRow.assigned_doctor_id === 2) {
      console.log("  ✓ Case status updated to 'approved' and assigned to doctor 2");
    } else {
      throw new Error(`Case status / assignment mismatch: ${JSON.stringify(caseRow)}`);
    }

    // Check commission record is created with 10% amount (₹4,500)
    const commResult = await pool.query('SELECT * FROM commission WHERE case_id = 1 AND doctor_id = 2');
    if (commResult.rows.length > 0) {
      const commRow = commResult.rows[0];
      console.log(`  ✓ Commission record found: ₹${Number(commRow.commission_amount).toLocaleString()} (Status: ${commRow.status})`);
      if (Number(commRow.commission_amount) !== 4500) {
        throw new Error(`Commission amount mismatch! Expected 4500, got ${commRow.commission_amount}`);
      }
    } else {
      throw new Error('No commission record found for case 1!');
    }

    console.log('\n⭐ ALL DOCTOR QUOTE SYSTEM TESTS PASSED! ⭐');

  } catch (err) {
    console.error('❌ Test failed:', err.message);
  } finally {
    // Reset case 1 back to unassigned/pending for clean development state
    await pool.query('DELETE FROM commission WHERE case_id = 1');
    await pool.query('DELETE FROM quotes WHERE case_id = 1');
    await pool.query('UPDATE cases SET assigned_doctor_id = NULL, status = \'pending\' WHERE id = 1');
    await pool.end();
  }
}

testQuoteSystem();
