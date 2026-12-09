import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AppLayout.css';

function NutrifyLogo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="8" fill="#1B4332" />
      <path
        d="M20.5 7.5C15.5 7.5 11.2 9.8 9.3 13.9C8.2 16.3 8.4 18.8 9.2 20.5C11.1 20.8 13.8 20.5 16.1 19C19.6 16.7 20.7 12.1 20.5 7.5Z"
        fill="#D9ED92"
      />
      <path
        d="M8.5 20.5C10.8 16.8 13.9 13.9 18 11.5"
        stroke="#1B4332"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <NavLink to="/dashboard" className="app-brand" onClick={closeMenu}>
            <NutrifyLogo />
            <div className="app-brand__text">
              <span className="app-brand__name">Nutrify</span>
              <span className="app-brand__tag">Daily Nutrition</span>
            </div>
          </NavLink>

          <button
            type="button"
            className="app-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <span className="app-menu-toggle__bar" />
            <span className="app-menu-toggle__bar" />
            <span className="app-menu-toggle__bar" />
          </button>

          <nav
            className={`app-nav${menuOpen ? ' app-nav--open' : ''}`}
            aria-label="Main navigation"
          >
            <div className="app-nav__links">
              <NavLink
                to="/dashboard"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `app-nav__link${isActive ? ' app-nav__link--active' : ''}`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/foods"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `app-nav__link${isActive ? ' app-nav__link--active' : ''}`
                }
              >
                Foods
              </NavLink>
              <NavLink
                to="/track"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `app-nav__link${isActive ? ' app-nav__link--active' : ''}`
                }
              >
                Tracking
              </NavLink>
              {user?.role === 'admin' && (
                <NavLink
                  to="/users"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `app-nav__link${isActive ? ' app-nav__link--active' : ''}`
                  }
                >
                  Users
                </NavLink>
              )}
            </div>

            <div className="app-user">
              <div className="app-user__meta">
                <span className="app-user__email">{user?.email || 'Member'}</span>
                <span className="app-user__role">{user?.role || 'user'}</span>
              </div>
              <button
                type="button"
                className="app-logout-btn"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="app-main">{children}</main>
    </div>
  );
}

export default AppLayout;
