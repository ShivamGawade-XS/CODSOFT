import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>elevate<span>Job.</span></h3>
          <p>Connecting talent with opportunity. Find your dream career or hire the perfect candidate.</p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>For Job Seekers</h4>
            <Link to="/jobs">Browse Jobs</Link>
            <Link to="/register">Create Account</Link>
            <Link to="/login">Sign In</Link>
          </div>
          <div className="footer-col">
            <h4>For Employers</h4>
            <Link to="/register">Post a Job</Link>
            <Link to="/login">Employer Login</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} elevateJob. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
