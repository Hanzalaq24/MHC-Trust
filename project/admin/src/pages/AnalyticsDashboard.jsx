import { useState, useEffect } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { api } from '../api/client';
import '../styles/analytics.css';

export default function AnalyticsDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [monthlyTrend, setMonthlyTrend] = useState([]);
  const [doctorPerformance, setDoctorPerformance] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [dashRes, trendRes, perfRes] = await Promise.all([
        api.getAnalyticsDashboard(),
        api.getAnalyticsTrend(6),
        api.getAnalyticsPerformance(6)
      ]);

      setDashboard(dashRes.dashboard);
      setMonthlyTrend(trendRes.trend);
      setDoctorPerformance(perfRes.performance);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const isLight = document.body.classList.contains('light-theme');
  const gridColor = isLight ? '#cbd5e1' : '#334155';
  const textColor = isLight ? '#475569' : '#94a3b8';
  const tooltipBg = isLight ? '#ffffff' : '#1e293b';
  const tooltipBorder = isLight ? '#cbd5e1' : '#334155';
  const tooltipText = isLight ? '#0f172a' : '#f8fafc';

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (!dashboard) return <div className="error">Failed to load analytics</div>;

  const metrics = dashboard.metrics;
  const yearToDate = dashboard.yearToDate;

  return (
    <div className="analytics-dashboard">
      <div className="header">
        <h1>📊 Analytics Dashboard</h1>
        <button onClick={fetchAllData} className="btn-sm" style={{ padding: '0.5rem 1rem', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}>
          🔄 Refresh
        </button>
      </div>

      {/* Key Metrics Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">📋</div>
          <div className="metric-content">
            <h3>Cases This Month</h3>
            <p className="value">{metrics.casesThisMonth}</p>
            <p className="label">Year to date: {yearToDate.totalCases}</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">💰</div>
          <div className="metric-content">
            <h3>Total Revenue</h3>
            <p className="value">₹{metrics.totalRevenue?.toLocaleString()}</p>
            <p className="label">Year to date: ₹{yearToDate.totalRevenue?.toLocaleString()}</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">💸</div>
          <div className="metric-content">
            <h3>Commission Issued</h3>
            <p className="value">₹{metrics.commissionPending?.toLocaleString()}</p>
            <p className="label">Received: ₹{metrics.commissionReceived?.toLocaleString()}</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">👨‍⚕️</div>
          <div className="metric-content">
            <h3>Active Doctors</h3>
            <p className="value">{metrics.activeDoctors}</p>
            <p className="label">This month</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Cases & Revenue Trend */}
        <div className="chart-card">
          <h3>📈 6-Month Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" stroke={textColor} />
              <YAxis yAxisId="left" stroke="#3b82f6" />
              <YAxis yAxisId="right" orientation="right" stroke="#10b981" />
              <Tooltip contentStyle={{ background: tooltipBg, borderColor: tooltipBorder, color: tooltipText }} />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="cases" stroke="#3b82f6" name="Cases" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" name="Revenue (₹)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Case Status Breakdown */}
        <div className="chart-card">
          <h3>📊 Case Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dashboard.breakdown.caseStatus}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ name, percent }) => `${name.replace('_', ' ')}: ${(percent * 100).toFixed(0)}%`}
              >
                {dashboard.breakdown.caseStatus.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: tooltipBg, borderColor: tooltipBorder, color: tooltipText }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Doctor Performance Table */}
      <div className="section">
        <h3>👨‍⚕️ Doctor Performance (Last 6 Months)</h3>
        <div className="table-wrap">
          <table className="performance-table">
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Cases Handled</th>
                <th>Total Revenue Generated</th>
                <th>Commission Generated</th>
                <th>Commission Received</th>
                <th>Completion Rate</th>
              </tr>
            </thead>
            <tbody>
              {doctorPerformance.map(doc => (
                <tr key={doc.id}>
                  <td><strong>{doc.doctor_name}</strong></td>
                  <td>{doc.total_cases || 0}</td>
                  <td>₹{Number(doc.total_revenue || 0).toLocaleString()}</td>
                  <td>₹{Number(doc.total_commission || 0).toLocaleString()}</td>
                  <td>₹{Number(doc.received_commission || 0).toLocaleString()}</td>
                  <td>
                    <span className={`badge ${doc.completion_rate >= 80 ? 'success' : 'warning'}`}>
                      {Number(doc.completion_rate || 0).toFixed(0)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
