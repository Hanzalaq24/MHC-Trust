import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';

const API_URL = import.meta.env.VITE_API_URL !== undefined ? import.meta.env.VITE_API_URL : 'http://localhost:4000';

export default function ApplyCase() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [lang, setLang] = useState('en');
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [applicantName, setApplicantName] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [medicalReason, setMedicalReason] = useState('');
  const [adults, setAdults] = useState(0);
  const [women, setWomen] = useState(0);
  const [children, setChildren] = useState(0);
  const [earningMembers, setEarningMembers] = useState(0);
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [housingType, setHousingType] = useState('owned');
  const [monthlyRent, setMonthlyRent] = useState(0);
  const [zakatEligible, setZakatEligible] = useState(false);
  const [prevMhcAid, setPrevMhcAid] = useState(false);
  
  // Photo Upload State
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');

  const t = {
    en: {
      title: 'Patient Assistance Application',
      subtitle: 'Please fill out the form below for medical aid eligibility review.',
      personalInfo: 'Personal Information',
      name: 'Applicant Name',
      aadhaar: 'Aadhaar Number',
      phone: 'Mobile Number',
      address: 'Residential Address',
      photoTitle: 'Passport Size Photo',
      photoSubtitle: '(Click to upload)',
      medicalReason: 'Reason for Assistance',
      medicalPlaceholder: 'Describe the medical condition or assistance required...',
      familyComp: 'Family Composition',
      adults: 'Adults',
      women: 'Women',
      children: 'Children',
      totalSize: 'Total',
      financialStatus: 'Financial Status',
      earning: 'Earning Members',
      income: 'Monthly Income (₹)',
      housingInfo: 'Housing Information',
      owned: 'Owned',
      rented: 'Rented',
      rent: 'Monthly Rent (₹)',
      welfare: 'Welfare Eligibility',
      zakat: 'Zakat Eligibility',
      prevAid: 'Previous MHC Aid?',
      yes: 'Yes',
      no: 'No',
      submit: 'Submit Application',
      submitting: 'Submitting...',
      validationError: 'Please enter applicant name'
    },
    hi: {
      title: 'रोगी सहायता आवेदन',
      subtitle: 'चिकित्सा सहायता पात्रता समीक्षा के लिए कृपया नीचे दिया गया फॉर्म भरें।',
      personalInfo: 'व्यक्तिगत जानकारी',
      name: 'आवेदक का नाम',
      aadhaar: 'आधार नंबर',
      phone: 'मोबाइल नंबर',
      address: 'पता (एड्रेस)',
      photoTitle: 'पासपोर्ट फोटो',
      photoSubtitle: '(यहाँ क्लिक करें)',
      medicalReason: 'सहायता का कारण',
      medicalPlaceholder: 'चिकित्सा स्थिति या आवश्यक सहायता का वर्णन करें...',
      familyComp: 'परिवार की संरचना',
      adults: 'जवान',
      women: 'महिलाएं',
      children: 'बच्चे',
      totalSize: 'कुल',
      financialStatus: 'वित्तीय स्थिति',
      earning: 'कमाने वाले',
      income: 'मासिक आय (₹)',
      housingInfo: 'आवास की जानकारी',
      owned: 'अपना घर',
      rented: 'किराये का',
      rent: 'मासिक किराया (₹)',
      welfare: 'कल्याण पात्रता',
      zakat: 'ज़कात पात्रता',
      prevAid: 'पहले MHC से मदद मिली है?',
      yes: 'हाँ',
      no: 'नहीं',
      submit: 'आवेदन जमा करें',
      submitting: 'जमा किया जा रहा है...',
      validationError: 'कृपया आवेदक का नाम दर्ज करें'
    }
  }[lang];

  const totalMembers = Number(adults) + Number(women) + Number(children);

  const handlePhotoSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!applicantName.trim()) {
      return alert(t.validationError);
    }

    setLoading(true);
    const payload = {
      applicant_name: applicantName,
      aadhaar: aadhaar.trim(),
      phone: phone.trim(),
      address: address.trim(),
      medical_reason: medicalReason.trim(),
      family_adults: Number(adults) || 0,
      family_women: Number(women) || 0,
      family_children: Number(children) || 0,
      earning_members: Number(earningMembers) || 0,
      monthly_income: Number(monthlyIncome) || 0,
      housing_type: housingType,
      monthly_rent: housingType === 'rented' ? Number(monthlyRent) : 0,
      zakat_eligible: zakatEligible,
      prev_mhc_aid: prevMhcAid
    };

    try {
      // Step 1: Create Case
      const res = await api.createCase(payload);
      const caseId = res.case.id;

      // Step 2: Upload Photo if selected
      if (photoFile) {
        const formData = new FormData();
        formData.append('file', photoFile);
        const uploadRes = await api.uploadDocument(caseId, formData);
        
        // Step 3: Update Case with Photo URL
        const fileUrl = uploadRes.document.file_url;
        await api.updateCase(caseId, { photo_url: fileUrl });
      }

      alert(`Case #${caseId} created successfully!`);
      navigate(`/cases/${caseId}`);
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-page" style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '3rem' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>{t.title}</h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>{t.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--bg-input)', padding: '4px', borderRadius: '8px' }}>
          <button 
            type="button" 
            onClick={() => setLang('en')}
            className="btn-sm"
            style={{ 
              background: lang === 'en' ? 'var(--primary)' : 'transparent', 
              color: lang === 'en' ? 'white' : 'var(--text)',
              border: 'none',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px'
            }}
          >
            EN
          </button>
          <button 
            type="button" 
            onClick={() => setLang('hi')}
            className="btn-sm"
            style={{ 
              background: lang === 'hi' ? 'var(--primary)' : 'transparent', 
              color: lang === 'hi' ? 'white' : 'var(--text)',
              border: 'none',
              padding: '0.35rem 0.75rem',
              borderRadius: '6px'
            }}
          >
            HI
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Section 1: Personal Info & Photo Upload */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: '1.5rem' }} className="form-grid-responsive">
          {/* Inputs Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">person</span> {t.personalInfo}
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }} className="field-grid-2">
              <div className="field">
                <label>{t.name}</label>
                <input type="text" value={applicantName} onChange={e => setApplicantName(e.target.value)} required />
              </div>
              <div className="field">
                <label>{t.aadhaar}</label>
                <input type="text" value={aadhaar} onChange={e => setAadhaar(e.target.value)} />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="field-grid-2">
              <div className="field">
                <label>{t.phone}</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <div className="field">
                <label>{t.address}</label>
                <input type="text" value={address} onChange={e => setAddress(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Photo Card */}
          <div 
            onClick={triggerFileInput}
            style={{ 
              background: 'var(--bg-card)', 
              border: '2px dashed var(--border)', 
              borderRadius: '12px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              padding: '1.5rem', 
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '220px'
            }}
          >
            {photoPreview ? (
              <img src={photoPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-dim)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>add_a_photo</span>
                <p style={{ fontWeight: '600', fontSize: '0.85rem', margin: '0.25rem 0' }}>{t.photoTitle}</p>
                <p style={{ fontSize: '0.75rem' }}>{t.photoSubtitle}</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handlePhotoSelect} 
              accept="image/*" 
              style={{ display: 'none' }} 
            />
          </div>
        </div>

        {/* Section 2: Medical necessity */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined">clinical_notes</span> {t.medicalReason}
          </h3>
          <textarea 
            value={medicalReason} 
            onChange={e => setMedicalReason(e.target.value)} 
            placeholder={t.medicalPlaceholder}
            rows={4}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              background: 'var(--bg-input)', 
              border: '1px solid var(--border)', 
              color: 'var(--text)', 
              borderRadius: '8px', 
              outline: 'none',
              fontSize: '0.9rem'
            }}
          />
        </div>

        {/* Section 3: Family Composition & Financial Status */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-grid-responsive">
          {/* Family Composition Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">groups</span> {t.familyComp}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', alignItems: 'end' }}>
              <div className="field">
                <label style={{ fontSize: '0.7rem' }}>{t.adults}</label>
                <input type="number" value={adults} onChange={e => setAdults(e.target.value)} min="0" style={{ padding: '0.45rem' }} />
              </div>
              <div className="field">
                <label style={{ fontSize: '0.7rem' }}>{t.women}</label>
                <input type="number" value={women} onChange={e => setWomen(e.target.value)} min="0" style={{ padding: '0.45rem' }} />
              </div>
              <div className="field">
                <label style={{ fontSize: '0.7rem' }}>{t.children}</label>
                <input type="number" value={children} onChange={e => setChildren(e.target.value)} min="0" style={{ padding: '0.45rem' }} />
              </div>
              <div className="field" style={{ textAlign: 'center', background: 'var(--bg-input)', padding: '0.25rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <label style={{ fontSize: '0.65rem', marginBottom: '0.15rem' }}>{t.totalSize}</label>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--primary)' }}>{totalMembers}</span>
              </div>
            </div>
          </div>

          {/* Financial Status Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">account_balance_wallet</span> {t.financialStatus}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="field">
                <label>{t.earning}</label>
                <input type="number" value={earningMembers} onChange={e => setEarningMembers(e.target.value)} min="0" />
              </div>
              <div className="field">
                <label>{t.income}</label>
                <input type="number" value={monthlyIncome} onChange={e => setMonthlyIncome(e.target.value)} min="0" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Housing & Welfare */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-grid-responsive">
          {/* Housing Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">home</span> {t.housingInfo}
            </h3>
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                <input type="radio" name="housing" value="owned" checked={housingType === 'owned'} onChange={() => setHousingType('owned')} style={{ width: 'auto' }} />
                {t.owned}
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                <input type="radio" name="housing" value="rented" checked={housingType === 'rented'} onChange={() => setHousingType('rented')} style={{ width: 'auto' }} />
                {t.rented}
              </label>
            </div>
            {housingType === 'rented' && (
              <div className="field">
                <label>{t.rent}</label>
                <input type="number" value={monthlyRent} onChange={e => setMonthlyRent(e.target.value)} min="0" />
              </div>
            )}
          </div>

          {/* Welfare Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">welfare</span> {t.welfare}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                <span>{t.zakat}</span>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  <button type="button" className="btn-sm" onClick={() => setZakatEligible(true)} style={{ background: zakatEligible ? 'var(--primary)' : 'var(--bg-input)', color: zakatEligible ? 'white' : 'var(--text)' }}>{t.yes}</button>
                  <button type="button" className="btn-sm" onClick={() => setZakatEligible(false)} style={{ background: !zakatEligible ? 'var(--primary)' : 'var(--bg-input)', color: !zakatEligible ? 'white' : 'var(--text)' }}>{t.no}</button>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                <span>{t.prevAid}</span>
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  <button type="button" className="btn-sm" onClick={() => setPrevMhcAid(true)} style={{ background: prevMhcAid ? 'var(--primary)' : 'var(--bg-input)', color: prevMhcAid ? 'white' : 'var(--text)' }}>{t.yes}</button>
                  <button type="button" className="btn-sm" onClick={() => setPrevMhcAid(false)} style={{ background: !prevMhcAid ? 'var(--primary)' : 'var(--bg-input)', color: !prevMhcAid ? 'white' : 'var(--text)' }}>{t.no}</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={loading} style={{ padding: '0.9rem', fontSize: '1rem', borderRadius: '10px', marginTop: '1rem' }}>
          {loading ? t.submitting : t.submit}
        </button>
      </form>
    </div>
  );
}
