import { Router } from 'express';
import pool from '../db/pool.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);
router.use(authorize('admin', 'staff'));

/**
 * GET /api/analytics/dashboard
 * Main dashboard metrics
 */
router.get('/dashboard', async (req, res) => {
  try {
    const currentMonth = new Date().toISOString().split('T')[0].slice(0, 7);
    const currentYear = new Date().getFullYear();

    // 1. Total cases this month
    const casesThisMonth = await pool.query(
      `SELECT COUNT(*) as total FROM cases 
       WHERE TO_CHAR(created_at, 'YYYY-MM') = $1`,
      [currentMonth]
    );

    // 2. Total revenue (sum of agreed prices)
    const revenue = await pool.query(
      `SELECT SUM(quoted_price) as total FROM commission
       WHERE TO_CHAR(assigned_date, 'YYYY-MM') = $1`,
      [currentMonth]
    );

    // 3. Total commission issued/received
    const commission = await pool.query(
      `SELECT 
          SUM(commission_amount) as total_pending,
          SUM(CASE WHEN status = 'received' THEN commission_amount ELSE 0 END) as total_received
       FROM commission
       WHERE TO_CHAR(assigned_date, 'YYYY-MM') = $1`,
      [currentMonth]
    );

    // 4. Active doctors
    const activeDoctors = await pool.query(
      `SELECT COUNT(DISTINCT doctor_id) as total 
       FROM commission
       WHERE TO_CHAR(assigned_date, 'YYYY-MM') = $1`,
      [currentMonth]
    );

    // 5. Cases by status
    const caseStatus = await pool.query(
      `SELECT status, COUNT(*) as count
       FROM cases
       WHERE TO_CHAR(created_at, 'YYYY-MM') = $1
       GROUP BY status`,
      [currentMonth]
    );

    // 6. Year-to-date summary
    const yearToDate = await pool.query(
      `SELECT 
          (SELECT COUNT(*) FROM cases WHERE EXTRACT(YEAR FROM created_at) = $1) as total_cases,
          (SELECT COALESCE(SUM(quoted_price), 0) FROM commission WHERE EXTRACT(YEAR FROM assigned_date) = $1) as total_revenue,
          (SELECT COALESCE(SUM(commission_amount), 0) FROM commission WHERE EXTRACT(YEAR FROM assigned_date) = $1) as total_commission`,
      [currentYear]
    );

    res.json({
      success: true,
      dashboard: {
        month: currentMonth,
        year: currentYear,
        metrics: {
          casesThisMonth: parseInt(casesThisMonth.rows[0].total) || 0,
          totalRevenue: parseFloat(revenue.rows[0].total) || 0,
          commissionPending: parseFloat(commission.rows[0].total_pending) || 0,
          commissionReceived: parseFloat(commission.rows[0].total_received) || 0,
          activeDoctors: parseInt(activeDoctors.rows[0].total) || 0
        },
        breakdown: {
          caseStatus: caseStatus.rows
        },
        yearToDate: {
          totalCases: parseInt(yearToDate.rows[0].total_cases) || 0,
          totalRevenue: parseFloat(yearToDate.rows[0].total_revenue) || 0,
          totalCommission: parseFloat(yearToDate.rows[0].total_commission) || 0
        }
      }
    });

  } catch (error) {
    console.error('Dashboard analytics error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/analytics/monthly-trend/:months
 * Cases and revenue trend over months
 */
router.get('/monthly-trend/:months', async (req, res) => {
  try {
    const { months } = req.params;
    const numMonths = parseInt(months) || 6;

    const trend = await pool.query(
      `SELECT 
          TO_CHAR(c.created_at, 'YYYY-MM') as month,
          COUNT(c.id) as cases,
          COALESCE(SUM(co.quoted_price), 0) as revenue,
          COALESCE(SUM(co.commission_amount), 0) as commission
       FROM cases c
       LEFT JOIN commission co ON c.id = co.case_id
       WHERE c.created_at > NOW() - INTERVAL '${numMonths} months'
       GROUP BY TO_CHAR(c.created_at, 'YYYY-MM')
       ORDER BY month ASC`
    );

    res.json({
      success: true,
      trend: trend.rows
    });

  } catch (error) {
    console.error('Monthly trend analytics error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/analytics/doctor-performance/:months
 * Doctor earnings and case count
 */
router.get('/doctor-performance/:months', async (req, res) => {
  try {
    const { months } = req.params;
    const numMonths = parseInt(months) || 6;

    const performance = await pool.query(
      `SELECT 
          u.id,
          u.name as doctor_name,
          COUNT(c.id) as total_cases,
          COALESCE(SUM(co.quoted_price), 0) as total_revenue,
          COALESCE(SUM(co.commission_amount), 0) as total_commission,
          COALESCE(SUM(CASE WHEN co.status = 'received' THEN co.commission_amount ELSE 0 END), 0) as received_commission,
          COALESCE(AVG(CASE WHEN co.status = 'received' THEN 1 ELSE 0 END) * 100, 0) as completion_rate
       FROM users u
       LEFT JOIN commission co ON u.id = co.doctor_id
       LEFT JOIN cases c ON co.case_id = c.id
       WHERE u.role = 'doctor'
       AND (co.assigned_date IS NULL OR co.assigned_date > NOW() - INTERVAL '${numMonths} months')
       GROUP BY u.id, u.name
       ORDER BY total_commission DESC`
    );

    res.json({
      success: true,
      performance: performance.rows,
      period: `${numMonths} months`
    });

  } catch (error) {
    console.error('Doctor performance analytics error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
