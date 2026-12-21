import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../features/auth/AuthContext';

export function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  function onLogout() {
    logout();
    setOpen(false);
    nav('/');
  }

  const navLink = ({ isActive }: { isActive: boolean }) => isActive ? 'active' : '';

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to={user ? '/dashboard' : '/'} className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">MO</span>
            <span>MedOffice Academy</span>
          </Link>

          <button className="btn btn-secondary mobile-nav-toggle" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div className={`nav-wrap ${open ? 'open' : ''}`}>
            <nav className="nav" aria-label="Primary">
              {user ? (
                <>
                  <NavLink to="/dashboard" className={navLink} onClick={() => setOpen(false)}>Dashboard</NavLink>
                  <NavLink to="/courses" className={navLink} onClick={() => setOpen(false)}>Courses</NavLink>
                  <NavLink to="/practice" className={navLink} onClick={() => setOpen(false)}>Practice</NavLink>
                  <NavLink to="/flashcards" className={navLink} onClick={() => setOpen(false)}>Flashcards</NavLink>
                  <NavLink to="/progress" className={navLink} onClick={() => setOpen(false)}>Progress</NavLink>
                  <NavLink to="/simulations" className={navLink} onClick={() => setOpen(false)}>Simulations</NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/courses" className={navLink} onClick={() => setOpen(false)}>Courses</NavLink>
                  <a href="/#features" onClick={() => setOpen(false)}>Features</a>
                  <a href="/#curriculum" onClick={() => setOpen(false)}>Curriculum</a>
                </>
              )}
            </nav>
            <div className="nav-right">
              {user ? (
                <>
                  <NavLink to="/profile" className={navLink} onClick={() => setOpen(false)} style={{color:'#415364', fontWeight:600, fontSize:'.92rem', padding:'0.55rem 0.75rem'}}>
                    {user.display_name}
                  </NavLink>
                  <button className="btn btn-secondary btn-sm" onClick={onLogout}>Log out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>Log in</Link>
                  <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>Start free</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div style={{fontWeight:700, color:'var(--navy)', marginBottom:4}}>MedOffice Academy</div>
            <div>Free medical office assistant learning. Educational use only — not medical, legal, or certification advice.</div>
          </div>
          <div className="footer-links">
            <Link to="/courses">Courses</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
