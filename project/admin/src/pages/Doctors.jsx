import { useState, useEffect } from 'react';
import { api } from '../api/client';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [search, setSearch] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState('Orthopedic');
  const [hospitalAffiliation, setHospitalAffiliation] = useState('');
  const [commissionRate, setCommissionRate] = useState(0.10);

  const specialties = ['Orthopedic', 'Cardiology', 'Neurology', 'General Surgery', 'Pediatrics', 'Gynecology', 'General Medicine'];

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const res = await api.getDoctors();
      setDoctors(res.doctors || []);
    } catch (error) {
      console.error('Failed to fetch doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      return alert('Name, Email and Password are required');
    }

    try {
      await api.createDoctor({
        name,
        email,
        password,
        phone,
        specialty,
        hospital_affiliation: hospitalAffiliation,
        commission_rate: parseFloat(commissionRate)
      });
      alert('Doctor added successfully!');
      resetForm();
      setShowForm(false);
      fetchDoctors();
    } catch (error) {
      alert('Failed to add doctor: ' + error.message);
    }
  };

  const handleUpdateDoctor = async (e) => {
    e.preventDefault();
    if (!editingDoctor) return;

    try {
      await api.updateDoctor(editingDoctor.id, {
        name,
        email,
        phone,
        specialty,
        hospital_affiliation: hospitalAffiliation,
        commission_rate: parseFloat(commissionRate)
      });
      alert('Doctor details updated!');
      resetForm();
      setEditingDoctor(null);
      fetchDoctors();
    } catch (error) {
      alert('Failed to update doctor: ' + error.message);
    }
  };

  const handleStatusToggle = async (doc, field, value) => {
    try {
      await api.updateDoctor(doc.id, { [field]: value });
      fetchDoctors();
    } catch (error) {
      alert('Failed to update status: ' + error.message);
    }
  };

  const handleDeleteDoctor = async (doctorId) => {
    if (!confirm('Are you sure you want to delete this doctor?')) return;
    try {
      await api.deleteDoctor(doctorId);
      alert('Doctor deleted successfully!');
      fetchDoctors();
    } catch (error) {
      alert('Failed to delete doctor: ' + error.message);
    }
  };

  const startEdit = (doc) => {
    setEditingDoctor(doc);
    setName(doc.name || '');
    setEmail(doc.email || '');
    setPhone(doc.phone || '');
    setSpecialty(doc.specialty || 'Orthopedic');
    setHospitalAffiliation(doc.hospital_affiliation || '');
    setCommissionRate(doc.commission_rate || 0.10);
    setShowForm(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setPhone('');
    setSpecialty('Orthopedic');
    setHospitalAffiliation('');
    setCommissionRate(0.10);
  };

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name?.toLowerCase().includes(search.toLowerCase()) || 
                          doc.email?.toLowerCase().includes(search.toLowerCase()) ||
                          doc.phone?.includes(search);
    const matchesSpecialty = !specialtyFilter || doc.specialty === specialtyFilter;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="doctors-page" style={{ padding: '2rem' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>👨‍⚕️ Doctors Management</h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Manage system doctors, commissions, and assignment limits.</p>
        </div>
        <button
          onClick={() => {
            if (showForm) {
              resetForm();
              setEditingDoctor(null);
            }
            setShowForm(!showForm);
          }}
          className="btn-primary"
          style={{ width: 'auto', padding: '0.5rem 1.25rem' }}
        >
          {showForm ? 'Cancel' : 'Add New Doctor'}
        </button>
      </div>

      {/* Form Area */}
      {showForm && (
        <form onSubmit={editingDoctor ? handleUpdateDoctor : handleAddDoctor} className="create-form" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1.5rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3>{editingDoctor ? 'Edit Doctor Details' : 'Add New Doctor Profile'}</h3>
          <div className="form-row">
            <div className="field">
              <label>Doctor Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="field">
              <label>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>
          <div className="form-row">
            {!editingDoctor && (
              <div className="field">
                <label>Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
            )}
            <div className="field">
              <label>Contact Phone</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label>Medical Specialty</label>
              <select value={specialty} onChange={e => setSpecialty(e.target.value)}>
                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Hospital Affiliation</label>
              <input type="text" value={hospitalAffiliation} onChange={e => setHospitalAffiliation(e.target.value)} />
            </div>
          </div>
          <div className="form-row" style={{ gridTemplateColumns: '1fr' }}>
            <div className="field">
              <label>Commission Rate (Multiplier, e.g. 0.10 for 10%)</label>
              <input type="number" step="0.01" min="0" max="1" value={commissionRate} onChange={e => setCommissionRate(e.target.value)} />
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '0.65rem' }}>
            {editingDoctor ? 'Save Changes' : 'Create Doctor Account'}
          </button>
        </form>
      )}

      {/* Search and Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Search by name, email, or contact number..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 2 }}
        />
        <select value={specialtyFilter} onChange={e => setSpecialtyFilter(e.target.value)} style={{ flex: 1 }}>
          <option value="">All Specialties</option>
          {specialties.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Grid List */}
      {loading ? (
        <div className="loading">Loading doctor profiles...</div>
      ) : filteredDoctors.length === 0 ? (
        <div className="empty">No doctors matching criteria found.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredDoctors.map(doc => (
            <div key={doc.id} className="card-info" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text)' }}>{doc.name}</h4>
                  <span style={{ fontSize: '0.75rem', background: 'var(--bg-input)', padding: '0.25rem 0.5rem', borderRadius: '4px', color: 'var(--primary)', fontWeight: 'bold', display: 'inline-block', marginTop: '0.25rem' }}>
                    {doc.specialty}
                  </span>
                </div>
                
                {/* Status Toggles */}
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  <button 
                    onClick={() => handleStatusToggle(doc, 'is_active', !doc.is_active)}
                    title={doc.is_active ? 'Deactivate Doctor' : 'Activate Doctor'}
                    style={{ background: doc.is_active ? '#10b98122' : 'var(--bg-input)', color: doc.is_active ? '#10b981' : 'var(--text-dim)', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 'bold' }}
                  >
                    {doc.is_active ? 'ACTIVE' : 'INACTIVE'}
                  </button>
                  <button 
                    onClick={() => handleStatusToggle(doc, 'is_paused', !doc.is_paused)}
                    title={doc.is_paused ? 'Resume Assignments' : 'Pause Assignments'}
                    style={{ background: doc.is_paused ? '#f59e0b22' : 'var(--bg-input)', color: doc.is_paused ? '#f59e0b' : 'var(--text-dim)', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 'bold' }}
                  >
                    {doc.is_paused ? 'PAUSED' : 'ASSIGN'}
                  </button>
                  <button 
                    onClick={() => handleStatusToggle(doc, 'is_blocked', !doc.is_blocked)}
                    title={doc.is_blocked ? 'Unblock Doctor' : 'Block Doctor'}
                    style={{ background: doc.is_blocked ? '#ef444422' : 'var(--bg-input)', color: doc.is_blocked ? '#ef4444' : 'var(--text-dim)', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 'bold' }}
                  >
                    {doc.is_blocked ? 'BLOCKED' : 'BLOCK'}
                  </button>
                </div>
              </div>

              {/* Doctor Details */}
              <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '0.4rem', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                <div>🏥 <strong>Hospital:</strong> {doc.hospital_affiliation || '—'}</div>
                <div>📱 <strong>Phone:</strong> {doc.phone || '—'}</div>
                <div>📧 <strong>Email:</strong> {doc.email}</div>
                <div>💰 <strong>Rate:</strong> {(doc.commission_rate * 100).toFixed(0)}%</div>
              </div>

              {/* Performance Metrics */}
              <div style={{ background: 'var(--bg-input)', padding: '0.75rem', borderRadius: '8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.8rem', textAlign: 'center' }}>
                <div>
                  <div style={{ color: 'var(--text-dim)' }}>Cases Assigned</div>
                  <strong style={{ fontSize: '1rem', color: 'var(--text)' }}>{doc.total_cases || 0}</strong>
                </div>
                <div>
                  <div style={{ color: 'var(--text-dim)' }}>Completed Cases</div>
                  <strong style={{ fontSize: '1rem', color: 'var(--text)' }}>{doc.completed_cases || 0}</strong>
                </div>
              </div>

              {/* Contact Actions & CRUD Buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                {/* Communications */}
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {doc.phone && (
                    <>
                      <a href={`tel:${doc.phone}`} className="btn-sm" style={{ display: 'flex', alignItems: 'center', padding: '0.35rem' }} title="Call Doctor">
                        <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>call</span>
                      </a>
                      <a href={`https://wa.me/${doc.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn-sm" style={{ display: 'flex', alignItems: 'center', padding: '0.35rem', background: '#25D36622', color: '#25D366', borderColor: '#25D36644' }} title="WhatsApp Doctor">
                        <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chat</span>
                      </a>
                    </>
                  )}
                  <a href={`mailto:${doc.email}`} className="btn-sm" style={{ display: 'flex', alignItems: 'center', padding: '0.35rem' }} title="Send Email">
                    <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>mail</span>
                  </a>
                </div>

                {/* Edit / Delete */}
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  <button onClick={() => startEdit(doc)} className="btn-sm" style={{ padding: '0.25rem 0.5rem' }}>
                    Edit
                  </button>
                  <button onClick={() => handleDeleteDoctor(doc.id)} className="btn-danger" style={{ padding: '0.25rem 0.5rem', borderRadius: '6px' }}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
