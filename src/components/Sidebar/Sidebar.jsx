import { NavLink, useLocation } from 'react-router-dom';
import { MdDashboard, MdMenuBook, MdTask, MdSchedule, MdAutoAwesome, MdMenu, MdClose } from 'react-icons/md';
import { useState } from 'react';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <MdDashboard /> },
  { path: '/subjects', label: 'Subjects', icon: <MdMenuBook /> },
  { path: '/tasks', label: 'Tasks', icon: <MdTask /> },
  { path: '/revision', label: 'Revision', icon: <MdSchedule /> },
  { path: '/ai-tools', label: 'AI Assistant', icon: <MdAutoAwesome /> },
];

function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <MdClose /> : <MdMenu />}
      </button>

      <div
        className={`sidebar-overlay ${mobileOpen ? 'show' : ''}`}
        onClick={closeMobile}
      />

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">🎓</div>
          <div className="sidebar-brand">
            <h2>StudyAI</h2>
            <span>Smart Study Companion</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${isActive || (item.path === '/dashboard' && location.pathname === '/') ? 'active' : ''}`
              }
              onClick={closeMobile}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div style={{ padding: '12px 16px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            📚 Keep Learning!
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
