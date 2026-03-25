import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Find Your Dream Job Today</h1>
          <p>Connect with top employers and discover opportunities that match your skills and passion.</p>
          <div className="hero-actions">
            <Link to="/jobs" className="btn-primary hero-btn">Browse Jobs</Link>
            <Link to="/register" className="btn-outline hero-btn">Join Now</Link>
          </div>
        </div>
      </section>
      
      <section className="featured-jobs">
        <h2>Featured Opportunities</h2>
        <div className="job-grid">
          {/* Mock Featured Jobs for UI purpose */}
          {[1, 2, 3].map((_, idx) => (
            <div key={idx} className="job-card">
              <div className="job-card-header">
                <h3>Senior Frontend Engineer</h3>
                <span className="job-type">Full-time</span>
              </div>
              <p className="company-name">TechCorp Innovations</p>
              <p className="job-location">📍 Remote, US</p>
              <Link to="/jobs" className="btn-text view-job">View Details &rarr;</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
