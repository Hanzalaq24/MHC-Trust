import { useState, useEffect } from 'react';
import { api } from '../api/client';

const STATUS_COLORS = {
  pending: '#f59e0b',
  under_review: '#3b82f6',
  approved: '#10b981',
  rejected: '#ef4444',
  completed: '#6366f1'
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboard()
      .then(data => {
        setStats(data.stats);
        setRecent(data.recent_cases);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (!stats) return <div className="error">Failed to load dashboard</div>;

  const statCards = [
    { label: 'Total Cases', value: stats.total, icon: 'folder_open', color: '#6366f1' },
    { label: 'Pending', value: stats.pending, icon: 'pending', color: '#f59e0b' },
    { label: 'Under Review', value: stats.under_review, icon: 'visibility', color: '#3b82f6' },
    { label: 'Approved', value: stats.approved, icon: 'check_circle', color: '#10b981' },
    { label: 'Rejected', value: stats.rejected, icon: 'cancel', color: '#ef4444' },
    { label: 'Completed', value: stats.completed, icon: 'task_alt', color: '#8b5cf6' },
    { label: 'Staff Users', value: stats.total_users, icon: 'group', color: '#ec4899' }
  ];

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="stat-grid">
        {statCards.map(s => (
          <div key={s.label} className="stat-card">
            <span className="material-symbols-outlined" style={{ color: s.color }}>{s.icon}</span>
            <div className="stat-info">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <h3>Recent Cases</h3>
      {recent.length === 0 ? (
        <p className="empty">No cases yet</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Applicant</th>
                <th>Status</th>
                <th>Doctor</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(c => (
                <tr key={c.id}>
                  <td>#{c.id}</td>
                  <td>{c.applicant_name}</td>
                  <td>
                    <span className="badge" style={{ background: STATUS_COLORS[c.status] + '22', color: STATUS_COLORS[c.status] }}>
                      {c.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>{c.doctor_name || '—'}</td>
                  <td>{new Date(c.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
