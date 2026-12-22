/**
 * Layout - sidebar navigation + page content.
 * Navigation links change depending on the user's role.
 * On small screens the sidebar becomes a slide-in menu.
 */
import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import useAuth from '../hooks/useAuth';
import { ROLE_LABEL } from '../utils/constants';
import { getInitials } from '../utils/format';

const ADMIN_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { to: '/tasks', label: 'All Tasks', icon: 'tasks' },
  { to: '/kanban', label: 'Kanban Board', icon: 'kanban' },
  { to: '/team', label: 'Team Members', icon: 'team' },
  { to: '/profile', label: 'Profile', icon: 'profile' },
];

const MEMBER_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { to: '/my-tasks', label: 'My Tasks', icon: 'mytasks' },
  { to: '/kanban', label: 'Kanban Board', icon: 'kanban' },
  { to: '/profile', label: 'Profile', icon: 'profile' },
];

export default function Layout() {
  const { user, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const links = isAdmin ? ADMIN_LINKS : MEMBER_LINKS;

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">Skip to main content</a>

      <header className="topbar">
        <button type="button" className="icon-btn icon-btn-light" onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu" aria-expanded={open} aria-controls="sidebar">
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
        <span className="brand-name">TaskFlow</span>
      </header>

      <aside id="sidebar" className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#2F4BA8" /><path d="M18 33l9 9 19-21" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="brand-name">TaskFlow</span>
        </div>

        <nav aria-label="Main navigation">
          <ul className="nav-list">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
                  <Icon name={link.icon} /> {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-user">
          <span className="avatar" aria-hidden="true">{getInitials(user.fullName)}</span>
          <div className="sidebar-user-text">
            <strong>{user.fullName}</strong>
            <span>{ROLE_LABEL[user.role]}</span>
          </div>
          <button type="button" className="icon-btn icon-btn-light" onClick={handleLogout} aria-label="Log out"><Icon name="logout" /></button>
        </div>
      </aside>
      {open && <div className="sidebar-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}

      <main id="main" className="content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
