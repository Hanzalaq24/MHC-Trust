import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => localStorage.getItem('mhc_theme') || 'dark');

  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('mhc_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleInstallClick = () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      }
      setDeferredPrompt(null);
    });
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header" style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>
          <img 
            src="/admin/logo.svg" 
            alt="MHC Logo" 
            style={{ 
              height: '36px', 
              width: 'auto', 
              filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'none' 
            }} 
          />
        </div>
        <nav>
          <NavLink to="/" end>
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </NavLink>
          <NavLink to="/analytics">
            <span className="material-symbols-outlined">analytics</span>
            Analytics
          </NavLink>
          <NavLink to="/cases">
            <span className="material-symbols-outlined">folder_open</span>
            Cases
          </NavLink>
          <NavLink to="/apply">
            <span className="material-symbols-outlined">add_box</span>
            Apply Form
          </NavLink>
          <NavLink to="/doctors">
            <span className="material-symbols-outlined">medical_services</span>
            Doctors
          </NavLink>
          <NavLink to="/users">
            <span className="material-symbols-outlined">group</span>
            Staff
          </NavLink>
          <NavLink to="/commissions">
            <span className="material-symbols-outlined">payments</span>
            Commissions
          </NavLink>
        </nav>
        {deferredPrompt && (
          <div style={{ padding: '0 1.25rem 1rem 1.25rem' }}>
            <button 
              className="btn-primary" 
              onClick={handleInstallClick}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.8rem',
                padding: '0.5rem'
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>download</span>
              Install Admin App
            </button>
          </div>
        )}
        <div className="sidebar-footer">
          <div className="user-info">
            <span className="material-symbols-outlined">account_circle</span>
            <div>
              <strong>{user?.name}</strong>
              <small>{user?.role}</small>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.25rem' }}>
            <button className="btn-logout" onClick={toggleTheme} title="Toggle Theme">
              <span className="material-symbols-outlined">{theme === 'light' ? 'dark_mode' : 'light_mode'}</span>
            </button>
            <button className="btn-logout" onClick={handleLogout} title="Logout">
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile App Header */}
      <header className="mobile-header">
        <div className="brand-wrap">
          <img 
            src="/admin/logo.svg" 
            alt="MHC Logo" 
            style={{ 
              height: '28px', 
              width: 'auto', 
              filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'none' 
            }} 
          />
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {deferredPrompt && (
            <button 
              onClick={handleInstallClick}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: '0.25rem', display: 'flex', alignItems: 'center' }}
              title="Install App"
            >
              <span className="material-symbols-outlined">download</span>
            </button>
          )}
          <button className="btn-logout-mobile" onClick={toggleTheme} title="Toggle Theme" style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', padding: '0.25rem' }}>
            <span className="material-symbols-outlined">{theme === 'light' ? 'dark_mode' : 'light_mode'}</span>
          </button>
          <button className="btn-logout-mobile" onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', padding: '0.25rem' }}>
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-nav">
        <NavLink to="/" end>
          <span className="material-symbols-outlined">dashboard</span>
          <span>Home</span>
        </NavLink>
        <NavLink to="/analytics">
          <span className="material-symbols-outlined">analytics</span>
          <span>Analytics</span>
        </NavLink>
        <NavLink to="/cases">
          <span className="material-symbols-outlined">folder_open</span>
          <span>Cases</span>
        </NavLink>
        <NavLink to="/apply">
          <span className="material-symbols-outlined">add_box</span>
          <span>Apply</span>
        </NavLink>
        <NavLink to="/doctors">
          <span className="material-symbols-outlined">medical_services</span>
          <span>Doctors</span>
        </NavLink>
      </nav>
    </div>
  );
}
