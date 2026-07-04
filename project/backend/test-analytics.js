import 'dotenv/config';
import { signToken } from './utils/tokens.js';

async function testAnalytics() {
  console.log('🧪 Starting Analytics Endpoints Verification...\n');

  const adminToken = signToken({ userId: 1 });

  try {
    // 1. Dashboard
    console.log('1️⃣ Fetching dashboard analytics metrics...');
    const dashRes = await fetch('http://localhost:4000/api/analytics/dashboard', {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    if (!dashRes.ok) throw new Error(`Dashboard API failed: ${dashRes.statusText}`);
    const dashData = await dashRes.json();
    console.log('  ✓ Metrics:', dashData.dashboard.metrics);
    console.log('  ✓ Breakdown (status count):', dashData.dashboard.breakdown.caseStatus);
    console.log('  ✓ YTD Stats:', dashData.dashboard.yearToDate);

    // 2. Trend
    console.log('\n2️⃣ Fetching monthly trends (last 6 months)...');
    const trendRes = await fetch('http://localhost:4000/api/analytics/monthly-trend/6', {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    if (!trendRes.ok) throw new Error(`Trend API failed: ${trendRes.statusText}`);
    const trendData = await trendRes.json();
    console.log(`  ✓ Data points found: ${trendData.trend.length}`);
    if (trendData.trend.length > 0) {
      console.log('  ✓ Sample Trend Point:', trendData.trend[0]);
    }

    // 3. Performance
    console.log('\n3️⃣ Fetching doctor performance ranking...');
    const perfRes = await fetch('http://localhost:4000/api/analytics/doctor-performance/6', {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    if (!perfRes.ok) throw new Error(`Performance API failed: ${perfRes.statusText}`);
    const perfData = await perfRes.json();
    console.log(`  ✓ Doctors tracked: ${perfData.performance.length}`);
    if (perfData.performance.length > 0) {
      console.log('  ✓ Top Doctor:', perfData.performance[0]);
    }

    console.log('\n⭐ ALL ANALYTICS VERIFICATION TESTS PASSED SUCCESSFULLY! ⭐');

  } catch (err) {
    console.error('❌ Analytics test failed:', err.message);
  }
}

testAnalytics();
