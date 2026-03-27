import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import './Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const JobsList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);
  const [applyForm, setApplyForm] = useState(null);
  const [resumeUrl, setResumeUrl] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(`${API_URL}/api/jobs`);
        const data = await res.json();
        if (res.ok) setJobs(data);
      } catch (error) {
        console.error('Failed to fetch jobs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleApply = async (e, jobId) => {
    e.preventDefault();
    if (!user || user.role !== 'candidate') {
      addToast('Please login as a candidate to apply.', 'error');
      return;
    }
    try {
      const res = await fetch(`${API_URL}/api/applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ jobId, resumeUrl, coverLetter })
      });
      const data = await res.json();
      if (res.ok) {
        addToast('Application submitted successfully!', 'success');
        setApplyForm(null);
        setResumeUrl('');
        setCoverLetter('');
      } else {
        addToast(data.message || 'Failed to submit application', 'error');
      }
    } catch (error) {
      addToast('Server error during application', 'error');
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (job.employer?.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (job.location || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType ? job.type === filterType : true;
    return matchesSearch && matchesFilter;
  });

  if (loading) return (
    <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
      Loading jobs...
    </div>
  );

  return (
    <div className="dashboard-container" style={{ maxWidth: '1100px' }}>
      <div className="dashboard-header" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1.5rem' }}>
        <div>
          <h1>Available Jobs</h1>
          <p>Find your next opportunity from {jobs.length} open positions</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', width: '100%', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="🔍 Search by title, company, or location..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)}
            style={{ flex: 1, minWidth: '200px' }}
          />
          <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ width: '180px' }}>
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Freelance">Freelance</option>
          </select>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="jobs-list">
          {filteredJobs.map(job => (
            <div key={job._id} className="dashboard-job-card" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="job-info" style={{ flex: 1 }}>
                  <Link to={`/jobs/${job._id}`} style={{ textDecoration: 'none' }}>
                    <h4 style={{ color: 'var(--text-color)', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.target.style.color = 'var(--primary-color)'}
                        onMouseLeave={e => e.target.style.color = 'var(--text-color)'}>
                      {job.title}
                    </h4>
                  </Link>
                  <p><strong>{job.employer?.companyName}</strong> — 📍 {job.location}</p>
                  {job.salary && <p style={{ color: 'var(--success-color)', fontWeight: 600, fontSize: '0.9rem', margin: '0.3rem 0' }}>💰 {job.salary}</p>}
                  <p style={{ marginTop: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    {job.description?.substring(0, 150)}{job.description?.length > 150 ? '...' : ''}
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', flexShrink: 0 }}>
                  <span className="badge">{job.type}</span>
                  {applyForm !== job._id && (
                    <button className="btn-primary" style={{ fontSize: '0.9rem' }} onClick={() => setApplyForm(job._id)}>Apply Now</button>
                  )}
                </div>
              </div>
              
              {applyForm === job._id && (
                <form onSubmit={(e) => handleApply(e, job._id)} style={{ marginTop: '1.2rem', paddingTop: '1.2rem', borderTop: '1px solid var(--border-color)' }}>
                  <div className="form-group">
                    <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Resume URL *</label>
                    <input type="url" placeholder="https://drive.google.com/your-resume" required value={resumeUrl} onChange={e => setResumeUrl(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Cover Letter</label>
                    <textarea placeholder="Why are you a great fit for this role? (optional)" rows="3" value={coverLetter} onChange={e => setCoverLetter(e.target.value)}></textarea>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="submit" className="btn-primary">Submit Application</button>
                    <button type="button" className="btn-secondary" onClick={() => setApplyForm(null)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          ))}
          {filteredJobs.length === 0 && (
            <div className="empty-state">
              <p>No jobs found matching your criteria.</p>
              {searchTerm || filterType ? (
                <button className="btn-outline" onClick={() => { setSearchTerm(''); setFilterType(''); }}>Clear Filters</button>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobsList;
