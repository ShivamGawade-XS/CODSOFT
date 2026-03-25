import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">elevateJob.</Link>
      </div>
      <div className="navbar-links">
        <Link to="/jobs">Jobs</Link>
        {user ? (
          <>
            <Link to={user.role === 'employer' ? '/employer-dashboard' : '/candidate-dashboard'}>
              Dashboard
            </Link>
            <button className="btn-outline" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-text">Log in</Link>
            <Link to="/register" className="btn-primary">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
