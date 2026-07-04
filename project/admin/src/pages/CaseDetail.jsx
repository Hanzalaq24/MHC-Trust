import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import DocumentScanner from '../components/DocumentScanner';

const API_URL = import.meta.env.VITE_API_URL !== undefined ? import.meta.env.VITE_API_URL : 'http://localhost:4000';

const STATUS_COLORS = {
  pending: '#f59e0b',
  under_review: '#3b82f6',
  approved: '#10b981',
  rejected: '#ef4444',
  completed: '#6366f1'
};

const DOC_TYPES = ['Prescription', 'Report', 'Aadhaar', 'Income Proof', 'Photo', 'Other'];

export default function CaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { user } = useAuth();
  const [caseData, setCaseData] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [audit, setAudit] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [docType, setDocType] = useState('Other');
  const [docName, setDocName] = useState('');
  const [quotePrice, setQuotePrice] = useState('');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [submittingQuote, setSubmittingQuote] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const loadData = () => {
    return Promise.all([
      api.getCase(id),
      api.getUsers().catch(() => ({ users: [] })),
      api.getQuotes(id).catch(() => ({ quotes: [] }))
    ])
      .then(([caseRes, usersRes, quotesRes]) => {
        setCaseData(caseRes.case);
        setDocuments(caseRes.documents);
        setAudit(caseRes.audit);
        setUsers(usersRes.users || []);
        setQuotes(quotesRes.quotes || []);
      });
  };

  useEffect(() => {
    loadData().catch(console.error).finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (quotes && user) {
      const myQuote = quotes.find(q => q.doctor_id === user.id);
      if (myQuote) {
        setQuotePrice(myQuote.quoted_price);
        setQuoteNotes(myQuote.notes || '');
      }
    }
  }, [quotes, user]);

  const updateCase = async (updates) => {
    setUpdating(true);
    try {
      const res = await api.updateCase(id, updates);
      setCaseData(res.case);
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleFileUpload = async (file) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('file_name', docName || file.name);
      formData.append('file_type', docType);

      await api.uploadDocument(id, formData);
      setDocName('');
      const caseRes = await api.getCase(id);
      setDocuments(caseRes.documents);
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) handleFileUpload(file);
  };

  const handleDeleteDoc = async (docId) => {
    if (!confirm('Delete this document?')) return;
    try {
      await api.deleteDocument(docId);
      setDocuments(docs => docs.filter(d => d.id !== docId));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    if (!quotePrice || Number(quotePrice) <= 0) {
      return alert('Please enter a valid price');
    }
    setSubmittingQuote(true);
    try {
      await api.submitQuote({
        caseId: Number(id),
        price: Number(quotePrice),
        notes: quoteNotes
      });
      alert('Quote submitted successfully!');
      const quotesRes = await api.getQuotes(id).catch(() => ({ quotes: [] }));
      setQuotes(quotesRes.quotes || []);
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmittingQuote(false);
    }
  };

  const handleAssignQuote = async (quoteId) => {
    if (!confirm('Are you sure you want to assign this case to this doctor and approve it?')) return;
    setUpdating(true);
    try {
      const res = await api.assignQuote(quoteId);
      alert(res.message || 'Case assigned successfully');
      await loadData();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleAssignDoctor = (e) => {
    const doctorId = e.target.value ? Number(e.target.value) : null;
    updateCase({ assigned_doctor_id: doctorId });
  };

  const handleStatusChange = (status) => {
    if (confirm(`Change status to "${status}"?`)) {
      updateCase({ status });
    }
  };

  const handleDelete = async () => {
    if (confirm('Delete this case permanently?')) {
      try {
        await api.deleteCase(id);
        navigate('/cases');
      } catch (err) {
        alert(err.message);
      }
    }
  };

  if (loading) return <div className="loading">Loading case...</div>;
  if (!caseData) return <div className="error">Case not found</div>;

  const doctors = users.filter(u => u.role === 'doctor');

  return (
    <div className="case-detail">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>Case #{caseData.id} — {caseData.applicant_name}</h2>
          <span className="badge large" style={{ background: STATUS_COLORS[caseData.status] + '22', color: STATUS_COLORS[caseData.status], fontWeight: 'bold' }}>
            {{
              pending: 'P',
              under_review: 'UR',
              approved: 'A',
              rejected: 'R',
              completed: 'C'
            }[caseData.status] || caseData.status}
          </span>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            const shareUrl = `${window.location.origin}/admin/share/cases/${caseData.id}`;
            navigator.clipboard.writeText(shareUrl)
              .then(() => alert('Shareable document link copied to clipboard!'))
              .catch(() => alert('Failed to copy link. URL: ' + shareUrl));
          }}
          style={{ width: 'auto', padding: '0.45rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '1.15rem' }}>share</span>
          Share Case
        </button>
      </div>

      <div className="detail-grid">
        <div className="detail-card">
          <h3>Personal Information</h3>
          <div className="detail-row"><span>Name</span><strong>{caseData.applicant_name}</strong></div>
          <div className="detail-row"><span>Aadhaar</span><strong>{caseData.aadhaar || '—'}</strong></div>
          <div className="detail-row"><span>Phone</span><strong>{caseData.phone || '—'}</strong></div>
          <div className="detail-row"><span>Address</span><strong>{caseData.address || '—'}</strong></div>
        </div>

        <div className="detail-card">
          <h3>Family & Financial</h3>
          <div className="detail-row"><span>Adults</span><strong>{caseData.family_adults}</strong></div>
          <div className="detail-row"><span>Women</span><strong>{caseData.family_women}</strong></div>
          <div className="detail-row"><span>Children</span><strong>{caseData.family_children}</strong></div>
          <div className="detail-row"><span>Total Family</span><strong>{caseData.total_family_members}</strong></div>
          <div className="detail-row"><span>Earning Members</span><strong>{caseData.earning_members}</strong></div>
          <div className="detail-row"><span>Monthly Income</span><strong>₹{Number(caseData.monthly_income).toLocaleString()}</strong></div>
          <div className="detail-row"><span>Housing</span><strong>{caseData.housing_type || '—'}</strong></div>
          <div className="detail-row"><span>Monthly Rent</span><strong>₹{Number(caseData.monthly_rent).toLocaleString()}</strong></div>
          <div className="detail-row"><span>Zakat Eligible</span><strong>{caseData.zakat_eligible ? 'Yes' : 'No'}</strong></div>
          <div className="detail-row"><span>Previous MHC Aid</span><strong>{caseData.prev_mhc_aid ? 'Yes' : 'No'}</strong></div>
        </div>

        <div className="detail-card">
          <h3>Medical Reason</h3>
          <p className="medical-text">{caseData.medical_reason || 'No details provided'}</p>
        </div>

        <div className="detail-card">
          <h3>Actions</h3>
          <div className="action-group">
            <label>Status</label>
            <div className="status-buttons">
              {['pending', 'under_review', 'approved', 'rejected', 'completed'].map(s => (
                <button
                  key={s}
                  className={`status-btn ${caseData.status === s ? 'active' : ''}`}
                  style={{ borderColor: STATUS_COLORS[s], color: caseData.status === s ? '#fff' : STATUS_COLORS[s], background: caseData.status === s ? STATUS_COLORS[s] : 'transparent' }}
                  onClick={() => handleStatusChange(s)}
                  disabled={updating}
                >
                  {s.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
          <div className="action-group">
            <label>Assign Doctor</label>
            <select value={caseData.assigned_doctor_id || ''} onChange={handleAssignDoctor} disabled={updating}>
              <option value="">Unassigned</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
          <div className="action-group">
            <label>Officer Name</label>
            <input
              type="text"
              value={caseData.officer_name || ''}
              placeholder="Enter officer name"
              onBlur={(e) => updateCase({ officer_name: e.target.value })}
              disabled={updating}
            />
          </div>
          <button className="btn-danger" onClick={handleDelete}>Delete Case</button>
        </div>
      </div>

      <div className="detail-grid">
        <div className="detail-card">
          <h3>Documents ({documents.length})</h3>
          <div
            className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <span className="material-symbols-outlined">cloud_upload</span>
            <p>{uploading ? 'Uploading...' : 'Drop file here or click to browse'}</p>
            <small>Select document type before uploading</small>
            <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileSelect} accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" />
          </div>
          <div className="upload-meta">
            <select value={docType} onChange={e => setDocType(e.target.value)}>
              {DOC_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <input type="text" placeholder="Custom name (optional)" value={docName} onChange={e => setDocName(e.target.value)} />
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setShowScanner(true)}
            style={{ width: '100%', marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            <span className="material-symbols-outlined">photo_camera</span>
            Scan Document
          </button>
          {documents.length > 0 && (
            <div className="doc-list">
              {documents.map(d => (
                <div key={d.id} className="doc-item">
                  <span className="material-symbols-outlined">{d.file_type === 'Photo' ? 'image' : 'description'}</span>
                  <div>
                    <strong>{d.file_name || 'Unnamed'}</strong>
                    <small>{d.file_type} — {new Date(d.uploaded_at).toLocaleDateString()}</small>
                  </div>
                  <a href={d.file_url.startsWith('http') ? d.file_url : `${API_URL}${d.file_url}`} target="_blank" rel="noopener noreferrer" className="btn-sm">Open</a>
                  <button className="btn-sm btn-delete" onClick={() => handleDeleteDoc(d.id)}>Delete</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="detail-card">
          <h3>Quotes ({quotes.length})</h3>
          {quotes.length === 0 ? (
            <p className="empty">No quotes submitted yet</p>
          ) : (
            <div className="quote-list">
              {quotes.map((q, i) => (
                <div key={q.id} className={`quote-item ${i === 0 ? 'lowest' : ''}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="quote-rank">#{i + 1}</div>
                    <div className="quote-info">
                      <strong>₹{Number(q.quoted_price).toLocaleString()}</strong>
                      <small>{q.doctor_name} — {new Date(q.submitted_at).toLocaleDateString()}</small>
                      {q.notes && <p>{q.notes}</p>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {i === 0 && <span className="badge" style={{ background: '#10b98122', color: '#10b981' }}>Lowest</span>}
                    {user?.role === 'admin' && (caseData.status === 'pending' || caseData.status === 'under_review') && (
                      <button
                        className="btn-sm btn-assign"
                        onClick={() => handleAssignQuote(q.id)}
                        disabled={updating}
                        style={{ padding: '0.25rem 0.5rem', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}
                      >
                        Assign
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {user?.role === 'doctor' && caseData.assigned_doctor_id === user.id && (
          <div className="detail-card">
            <h3>{quotes.some(q => q.doctor_id === user.id) ? 'Update Your Quote' : 'Submit a Quote'}</h3>
            <form onSubmit={handleQuoteSubmit} className="quote-form-inline">
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Quoted Price (₹)</label>
                <input
                  type="number"
                  value={quotePrice}
                  onChange={e => setQuotePrice(e.target.value)}
                  placeholder="Enter price in INR"
                  required
                  style={{ width: '100%', padding: '0.5rem', background: 'var(--bg-input)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '0.25rem' }}
                />
              </div>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Notes / Comments</label>
                <textarea
                  value={quoteNotes}
                  onChange={e => setQuoteNotes(e.target.value)}
                  placeholder="Any additional details or medical notes..."
                  rows={3}
                  style={{ width: '100%', padding: '0.5rem', background: 'var(--bg-input)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '0.25rem', resize: 'vertical' }}
                />
              </div>
              <button type="submit" className="btn-primary" disabled={submittingQuote}>
                {submittingQuote ? 'Submitting...' : 'Submit Quote'}
              </button>
            </form>
          </div>
        )}
      </div>

      <div className="detail-card full-width">
        <h3>Audit Trail ({audit.length})</h3>
        {audit.length === 0 ? (
          <p className="empty">No activity recorded</p>
        ) : (
          <div className="audit-list">
            {audit.map(a => (
              <div key={a.id} className="audit-item">
                <div className="audit-dot" />
                <div>
                  <strong>{a.action.replace(/_/g, ' ')}</strong>
                  <small>{a.user_name || 'System'} — {new Date(a.timestamp).toLocaleString()}</small>
                  {a.details && <p>{a.details}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {showScanner && (
        <DocumentScanner
          caseId={id}
          onScanComplete={async () => {
            setShowScanner(false);
            const caseRes = await api.getCase(id);
            setDocuments(caseRes.documents);
          }}
        />
      )}
    </div>
  );
}
