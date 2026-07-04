import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';

const API_URL = import.meta.env.VITE_API_URL !== undefined ? import.meta.env.VITE_API_URL : 'http://localhost:4000';

export default function PublicCaseView() {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getPublicCase(id)
      .then(res => {
        setCaseData(res.case);
        setDocuments(res.documents || []);
      })
      .catch(err => {
        setError(err.message || 'Failed to load case');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', fontFamily: 'sans-serif' }}>Loading case document...</div>;
  if (error || !caseData) return <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', color: '#ef4444', fontFamily: 'sans-serif' }}>{error || 'Case not found'}</div>;

  return (
    <div style={{
      maxWidth: '800px',
      margin: '2rem auto',
      padding: '2rem',
      background: 'white',
      color: '#1e293b',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      borderRadius: '8px',
      fontFamily: "'Inter', sans-serif",
      lineHeight: '1.6'
    }}>
      {/* Header */}
      <div style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700, color: '#0f172a' }}>Medical Aid Application</h1>
          <p style={{ margin: '0.25rem 0 0', color: '#64748b', fontSize: '0.9rem' }}>Case Reference: #{caseData.id}</p>
        </div>
        <div style={{
          padding: '0.35rem 1rem',
          borderRadius: '50px',
          background: caseData.status === 'approved' ? '#d1fae5' : caseData.status === 'rejected' ? '#fee2e2' : '#fef3c7',
          color: caseData.status === 'approved' ? '#065f46' : caseData.status === 'rejected' ? '#991b1b' : '#92400e',
          fontSize: '0.85rem',
          fontWeight: 600,
          textTransform: 'uppercase'
        }}>
          {caseData.status.replace('_', ' ')}
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {/* Personal Details */}
        <div>
          <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem' }}>Personal Details</h3>
          <div style={{ fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Applicant Name:</span><strong>{caseData.applicant_name}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Aadhaar Number:</span><strong>{caseData.aadhaar || '—'}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Phone:</span><strong>{caseData.phone || '—'}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Address:</span><strong style={{ textAlign: 'right' }}>{caseData.address || '—'}</strong></div>
          </div>
        </div>

        {/* Financial & Family Details */}
        <div>
          <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem' }}>Financial & Family Profile</h3>
          <div style={{ fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Total Family Members:</span><strong>{caseData.total_family_members}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Monthly Income:</span><strong>₹{Number(caseData.monthly_income).toLocaleString()}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Housing Type:</span><strong>{caseData.housing_type || '—'}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0' }}><span style={{ color: '#64748b' }}>Monthly Rent:</span><strong>₹{Number(caseData.monthly_rent).toLocaleString()}</strong></div>
          </div>
        </div>
      </div>

      {/* Medical Reason */}
      <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '6px', marginBottom: '2rem', borderLeft: '4px solid #6366f1' }}>
        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem', color: '#0f172a' }}>Medical Necessity Reason</h3>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#334155' }}>{caseData.medical_reason || 'No specific details provided'}</p>
      </div>

      {/* Documents */}
      <div>
        <h2 style={{ fontSize: '1.35rem', color: '#0f172a', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Attached Documents ({documents.length})</h2>
        {documents.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No documents attached to this case.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {documents.map((doc, idx) => {
              const fileUrl = doc.file_url.startsWith('http') ? doc.file_url : `${API_URL}${doc.file_url}`;
              const isImage = /\.(jpg|jpeg|png|webp)$/i.test(doc.file_url);

              return (
                <div key={doc.id} style={{ border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ background: '#f8fafc', padding: '0.75rem 1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>
                      📄 Document #{idx + 1}: {doc.file_name} ({doc.file_type})
                    </span>
                    <a href={fileUrl} target="_blank" rel="noopener noreferrer" style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: '#4f46e5',
                      textDecoration: 'none',
                      padding: '0.25rem 0.75rem',
                      border: '1px solid #cbd5e1',
                      borderRadius: '4px',
                      background: 'white'
                    }}>
                      Open / Download
                    </a>
                  </div>
                  {isImage ? (
                    <div style={{ padding: '1rem', display: 'flex', justifyContent: 'center', background: '#f1f5f9' }}>
                      <img src={fileUrl} alt={doc.file_name} style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain', borderRadius: '4px' }} />
                    </div>
                  ) : (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b', fontSize: '0.9rem', background: '#f8fafc' }}>
                      This file is a PDF or other document format. Click "Open / Download" to view it.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
