import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Home = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch(`${API_URL}/api/jobs`);
        const data = await res.json();
        if (res.ok) {
          setFeaturedJobs(data.slice(0, 6));
        }
      } catch (err) {
        console.error('Failed to fetch', err);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="home-container">
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">🚀 #1 Job Platform for Professionals</div>
          <h1>Find Your <span className="gradient-text">Dream Job</span> Today</h1>
          <p>Connect with top employers and discover opportunities that match your skills, passion, and career goals.</p>
          <div className="hero-actions">
            <Link to="/jobs" className="btn-primary hero-btn">Browse Jobs →</Link>
            <Link to="/register" className="btn-outline hero-btn">Join Now — It's Free</Link>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <h3>500+</h3>
            <p>Active Job Listings</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <h3>200+</h3>
            <p>Top Companies</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <h3>10K+</h3>
            <p>Happy Candidates</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <h3>95%</h3>
            <p>Success Rate</p>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <p className="section-subtitle">Get started in three simple steps</p>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <h4>Create Your Profile</h4>
            <p>Sign up as a job seeker or employer and set up your professional profile.</p>
          </div>
          <div className="step-card">
            <div className="step-number">02</div>
            <h4>Search & Apply</h4>
            <p>Browse job listings, filter by category, and apply with just a few clicks.</p>
          </div>
          <div className="step-card">
            <div className="step-number">03</div>
            <h4>Get Hired</h4>
            <p>Receive email notifications, track your applications, and land your dream role.</p>
          </div>
        </div>
      </section>

      {/* ===== FEATURED JOBS ===== */}
      <section className="featured-jobs">
        <h2>Featured Opportunities</h2>
        <p className="section-subtitle">Hand-picked positions from leading companies</p>
        <div className="job-grid">
          {featuredJobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-card-header">
                <h3>{job.title}</h3>
                <span className="job-type">{job.type}</span>
              </div>
              <p className="company-name">{job.employer?.companyName}</p>
              <p className="job-location">📍 {job.location}</p>
              {job.salary && <p className="job-salary">💰 {job.salary}</p>}
              <Link to={`/jobs/${job._id}`} className="view-job">View Details →</Link>
            </div>
          ))}
          {featuredJobs.length === 0 && (
            <div className="empty-state" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>No jobs posted yet. Be the first employer to post!</p>
              <Link to="/register" className="btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>Get Started</Link>
            </div>
          )}
        </div>
        {featuredJobs.length > 0 && (
          <div className="section-cta">
            <Link to="/jobs" className="btn-outline">View All Jobs →</Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
