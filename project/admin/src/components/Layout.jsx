import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="material-symbols-outlined">medical_services</span>
          <span className="brand">MHC Admin</span>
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
          <NavLink to="/users">
            <span className="material-symbols-outlined">group</span>
            Staff
          </NavLink>
          <NavLink to="/commissions">
            <span className="material-symbols-outlined">payments</span>
            Commissions
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <span className="material-symbols-outlined">account_circle</span>
            <div>
              <strong>{user?.name}</strong>
              <small>{user?.role}</small>
            </div>
          </div>
          <button className="btn-logout" onClick={handleLogout}>
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile App Header */}
      <header className="mobile-header">
        <div className="brand-wrap">
          <span className="material-symbols-outlined">medical_services</span>
          <span className="brand">MHC Admin</span>
        </div>
        <button className="btn-logout-mobile" onClick={handleLogout}>
          <span className="material-symbols-outlined">logout</span>
        </button>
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
        <NavLink to="/commissions">
          <span className="material-symbols-outlined">payments</span>
          <span>Commissions</span>
        </NavLink>
      </nav>
    </div>
  );
}
