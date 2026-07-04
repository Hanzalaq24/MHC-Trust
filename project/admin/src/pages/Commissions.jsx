import { useState, useEffect } from 'react';
import { api } from '../api/client';

export default function Commissions() {
  const [commissions, setCommissions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  const loadCommissions = () => {
    setLoading(true);
    const params = {};
    if (filter) params.status = filter;
    api.getCommissions(params)
      .then(data => {
        setCommissions(data.commissions);
        setSummary(data.summary);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadCommissions(); }, [filter]);

  const handleMarkReceived = async (id) => {
    if (!confirm('Mark this commission as received?')) return;
    const paymentMethod = prompt('Enter payment method (e.g. Bank Transfer, Cash, Cheque):', 'Bank Transfer');
    if (paymentMethod === null) return; // User cancelled
    const receiptNumber = prompt('Enter receipt / transaction number (optional):', '');
    if (receiptNumber === null) return;
    const notes = prompt('Enter any additional notes (optional):', '');
    if (notes === null) return;

    try {
      await api.markCommissionReceived(id, {
        payment_method: paymentMethod,
        receipt_number: receiptNumber,
        notes: notes
      });
      loadCommissions();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleExport = () => {
    const csv = [
      ['ID', 'Case', 'Doctor', 'Amount', 'Commission', 'Status', 'Date', 'Payment Method', 'Receipt'].join(','),
      ...commissions.map(c => [
        c.id,
        c.applicant_name,
        c.doctor_name,
        c.quoted_price,
        c.commission_amount,
        c.status,
        new Date(c.assigned_date).toLocaleDateString(),
        c.payment_method || '',
        c.receipt_number || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `commissions_${new Date().toISOString().slice(0, 7)}.csv`;
    a.click();
  };

  return (
    <div className="commissions-page">
      <div className="page-header">
        <h2>Commissions</h2>
        <div className="filters">
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="received">Received</option>
          </select>
          <button className="btn-sm" onClick={handleExport}>Export CSV</button>
        </div>
      </div>

      {summary && (
        <div className="stat-grid">
          <div className="stat-card">
            <span className="material-symbols-outlined" style={{ color: '#6366f1' }}>payments</span>
            <div className="stat-info">
              <span className="stat-value">₹{Number(summary.total_amount).toLocaleString()}</span>
              <span className="stat-label">Total Commission</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="material-symbols-outlined" style={{ color: '#f59e0b' }}>pending</span>
            <div className="stat-info">
              <span className="stat-value">₹{Number(summary.pending_amount).toLocaleString()}</span>
              <span className="stat-label">Pending</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="material-symbols-outlined" style={{ color: '#10b981' }}>check_circle</span>
            <div className="stat-info">
              <span className="stat-value">₹{Number(summary.received_amount).toLocaleString()}</span>
              <span className="stat-label">Received</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="material-symbols-outlined" style={{ color: '#ec4899' }}>receipt_long</span>
            <div className="stat-info">
              <span className="stat-value">{summary.total}</span>
              <span className="stat-label">Total Cases</span>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : commissions.length === 0 ? (
        <div className="empty">No commissions found</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Case</th>
                <th>Doctor</th>
                <th>Quoted</th>
                <th>Commission (10%)</th>
                <th>Status</th>
                <th>Payment Info</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {commissions.map(c => (
                <tr key={c.id}>
                  <td>#{c.id}</td>
                  <td>{c.applicant_name}</td>
                  <td>{c.doctor_name}</td>
                  <td>₹{Number(c.quoted_price).toLocaleString()}</td>
                  <td><strong>₹{Number(c.commission_amount).toLocaleString()}</strong></td>
                  <td>
                    <span className="badge" style={{
                      background: c.status === 'received' ? '#10b98122' : '#f59e0b22',
                      color: c.status === 'received' ? '#10b981' : '#f59e0b'
                    }}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    {c.status === 'received' ? (
                      <div>
                        <span style={{ fontSize: '0.85rem', display: 'block' }}>{c.payment_method || '—'}</span>
                        {c.receipt_number && <small style={{ color: '#94a3b8' }}>#{c.receipt_number}</small>}
                      </div>
                    ) : (
                      <span style={{ color: '#64748b' }}>—</span>
                    )}
                  </td>
                  <td>{new Date(c.assigned_date).toLocaleDateString()}</td>
                  <td>
                    {c.status === 'pending' && (
                      <button className="btn-sm" onClick={() => handleMarkReceived(c.id)}>
                        Mark Received
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
