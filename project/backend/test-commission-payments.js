import 'dotenv/config';
import pool from './db/pool.js';
import { signToken } from './utils/tokens.js';

async function testCommissionPayments() {
  console.log('🧪 Starting Commission Payments Verification...\n');

  const adminToken = signToken({ userId: 1 });

  try {
    // 1. Create a mock case and mock commission
    console.log('1️⃣ Inserting mock case and pending commission...');
    const caseResult = await pool.query(
      `INSERT INTO cases (applicant_name, status)
       VALUES ($1, $2) RETURNING id`,
      ['Commission Test Case', 'approved']
    );
    const caseId = caseResult.rows[0].id;

    const commResult = await pool.query(
      `INSERT INTO commission (case_id, doctor_id, quoted_price, commission_amount, status)
       VALUES ($1, $2, $3, $4, 'pending') RETURNING id`,
      [caseId, 2, 50000, 5000]
    );
    const commId = commResult.rows[0].id;
    console.log(`  ✓ Mock commission inserted with ID: ${commId}`);

    // 2. Mark commission received via API
    console.log(`2️⃣ Updating commission ID ${commId} to received...`);
    const updateRes = await fetch(`http://localhost:4000/api/commissions/${commId}/received`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({
        payment_method: 'Bank Transfer',
        receipt_number: 'TXN-PAY-9988',
        notes: 'Charitable donation matching'
      })
    });

    if (!updateRes.ok) {
      const err = await updateRes.json();
      throw new Error(`Failed to update commission: ${JSON.stringify(err)}`);
    }

    const updateData = await updateRes.json();
    console.log('  ✓ API response:', updateData);

    // 3. Database Check
    console.log('3️⃣ Inspecting database record...');
    const dbResult = await pool.query('SELECT * FROM commission WHERE id = $1', [commId]);
    const row = dbResult.rows[0];

    if (
      row.status === 'received' &&
      row.payment_method === 'Bank Transfer' &&
      row.receipt_number === 'TXN-PAY-9988' &&
      row.notes === 'Charitable donation matching'
    ) {
      console.log('  ✓ Database fields match expected values perfectly!');
    } else {
      throw new Error(`Database fields did not match! Row state: ${JSON.stringify(row)}`);
    }

    console.log('\n⭐ ALL COMMISSION PAYMENT TESTS PASSED SUCCESSFULLY! ⭐');

  } catch (err) {
    console.error('❌ Test failed:', err.message);
  } finally {
    // Cleanup mock data
    await pool.query('DELETE FROM commission WHERE case_id IN (SELECT id FROM cases WHERE applicant_name = \'Commission Test Case\')');
    await pool.query('DELETE FROM cases WHERE applicant_name = \'Commission Test Case\'');
    await pool.end();
  }
}

testCommissionPayments();
