import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

const STATUS_COLORS = {
  pending: '#f59e0b',
  under_review: '#3b82f6',
  approved: '#10b981',
  rejected: '#ef4444',
  completed: '#6366f1'
};

export default function Cases() {
  const [cases, setCases] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const loadCases = () => {
    setLoading(true);
    const params = { page, limit: 15 };
    if (statusFilter) params.status = statusFilter;
    if (search) params.search = search;

    api.getCases(params)
      .then(data => {
        setCases(data.cases);
        setTotal(data.total);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadCases(); }, [page, statusFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    loadCases();
  };

  return (
    <div className="cases-page">
      <div className="page-header">
        <h2>Cases ({total})</h2>
        <div className="filters">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search name or phone..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit" className="btn-sm">Search</button>
          </form>
          <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="under_review">Under Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading cases...</div>
      ) : cases.length === 0 ? (
        <div className="empty">No cases found</div>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Applicant</th>
                  <th>Phone</th>
                  <th>Income</th>
                  <th>Family</th>
                  <th>Status</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cases.map(c => (
                  <tr key={c.id}>
                    <td>#{c.id}</td>
                    <td>{c.applicant_name}</td>
                    <td>{c.phone || '—'}</td>
                    <td>₹{Number(c.monthly_income).toLocaleString()}</td>
                    <td>{c.total_family_members}</td>
                    <td>
                      <span className="badge" style={{ background: STATUS_COLORS[c.status] + '22', color: STATUS_COLORS[c.status] }}>
                        {c.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td>{c.doctor_name || '—'}</td>
                    <td>{new Date(c.created_at).toLocaleDateString()}</td>
                    <td>
                      <Link to={`/cases/${c.id}`} className="btn-sm">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile App Cases List */}
          <div className="mobile-cases-list">
            {cases.map(c => (
              <Link to={`/cases/${c.id}`} key={c.id} className="case-mobile-card">
                <div className="card-info">
                  <div className="card-header-row">
                    <span className="case-id">#{c.id}</span>
                    <span className="badge" style={{ background: STATUS_COLORS[c.status] + '22', color: STATUS_COLORS[c.status] }}>
                      {c.status.replace('_', ' ')}
                    </span>
                  </div>
                  <strong className="applicant-name">{c.applicant_name}</strong>
                  <p className="phone-number">{c.phone || 'No Phone'}</p>
                  <div className="card-meta">
                    <span>Income: ₹{Number(c.monthly_income).toLocaleString()}</span>
                    <span>Doc: {c.doctor_name || '—'}</span>
                  </div>
                </div>
                <div className="card-chevron">
                  <span className="material-symbols-outlined">chevron_right</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="pagination">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</button>
            <span>Page {page}</span>
            <button disabled={cases.length < 15} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        </>
      )}
    </div>
  );
}
