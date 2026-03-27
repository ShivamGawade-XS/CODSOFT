import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">elevate<span>Job.</span></Link>
      </div>

      <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
        <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
        <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
      </button>

      <div className={`navbar-links ${mobileOpen ? 'active' : ''}`}>
        <Link to="/jobs" onClick={closeMenu}>Jobs</Link>
        {user ? (
          <>
            <Link to={user.role === 'employer' ? '/employer-dashboard' : '/candidate-dashboard'} onClick={closeMenu}>
              Dashboard
            </Link>
            <button className="btn-outline" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-text" onClick={closeMenu}>Log in</Link>
            <Link to="/register" className="btn-primary nav-signup" onClick={closeMenu}>Sign up</Link>
          </>
        )}
      </div>

      {mobileOpen && <div className="mobile-overlay" onClick={closeMenu}></div>}
    </nav>
  );
};

export default Navbar;
