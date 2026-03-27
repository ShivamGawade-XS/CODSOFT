import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import './Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const EmployerDashboard = () => {
  const { user } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [expandedJob, setExpandedJob] = useState(null);
  const [applicants, setApplicants] = useState({});
  const [formData, setFormData] = useState({
    title: '', description: '', requirements: '', location: '', salary: '', type: 'Full-time'
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(`${API_URL}/api/jobs/employer/me`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) setJobs(data);
      } catch (error) {
        console.error('Failed to fetch jobs', error);
      }
    };
    if (user?.token) fetchJobs();
  }, [user]);

  const handlePostJob = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setJobs([data, ...jobs]);
        setShowForm(false);
        setFormData({ title: '', description: '', requirements: '', location: '', salary: '', type: 'Full-time' });
        addToast('Job posted successfully!', 'success');
      } else {
        addToast(data.message || 'Failed to post job', 'error');
      }
    } catch (error) {
      addToast('An unexpected error occurred', 'error');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!confirm('Are you sure you want to delete this job posting?')) return;
    try {
      const res = await fetch(`${API_URL}/api/jobs/${jobId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (res.ok) {
        setJobs(jobs.filter(j => j._id !== jobId));
        addToast('Job deleted successfully', 'success');
      } else {
        const data = await res.json();
        addToast(data.message || 'Failed to delete job', 'error');
      }
    } catch (error) {
      addToast('Server error', 'error');
    }
  };

  const toggleApplicants = async (jobId) => {
    if (expandedJob === jobId) {
      setExpandedJob(null);
      return;
    }
    setExpandedJob(jobId);
    if (!applicants[jobId]) {
      try {
        const res = await fetch(`${API_URL}/api/jobs/${jobId}/applicants`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setApplicants(prev => ({ ...prev, [jobId]: data }));
        }
      } catch (error) {
        console.error('Failed to fetch applicants', error);
      }
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Employer Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Post New Job'}
        </button>
      </div>

      {showForm && (
        <form className="dashboard-form" onSubmit={handlePostJob}>
          <h3>Create Job Listing</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Job Title *</label>
              <input type="text" required placeholder="e.g. Senior React Developer"
                value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Location *</label>
              <input type="text" required placeholder="e.g. New York, NY"
                value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Salary Range</label>
              <input type="text" placeholder="e.g. $80,000 - $120,000"
                value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Job Type</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea rows="4" required placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
              value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Requirements *</label>
            <textarea rows="3" required placeholder="List the skills, experience, and qualifications needed..."
              value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})} />
          </div>
          <button type="submit" className="btn-primary">Publish Job</button>
        </form>
      )}

      <div className="dashboard-content">
        <h3>Your Active Postings ({jobs.length})</h3>
        <div className="jobs-list">
          {jobs.map(job => (
            <div key={job._id} className="dashboard-job-card" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="job-info">
                  <h4>{job.title}</h4>
                  <p>📍 {job.location} {job.salary && `• 💰 ${job.salary}`}</p>
                </div>
                <div className="job-stats">
                  <span className="badge">{job.type}</span>
                  <button className="btn-outline" style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}
                    onClick={() => toggleApplicants(job._id)}>
                    {expandedJob === job._id ? 'Hide' : 'View'} Applicants
                  </button>
                  <button className="btn-danger" onClick={() => handleDeleteJob(job._id)}>Delete</button>
                </div>
              </div>

              {expandedJob === job._id && (
                <div className="applicants-section">
                  {(applicants[job._id] || []).length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', padding: '0.5rem 0' }}>No applications yet.</p>
                  ) : (
                    (applicants[job._id] || []).map(app => (
                      <div key={app._id} className="applicant-card">
                        <div className="applicant-info">
                          <span className="applicant-name">{app.candidate?.name}</span>
                          <span className="applicant-email">{app.candidate?.email}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span className={`badge status-${app.status?.toLowerCase()}`}>{app.status}</span>
                          {app.resumeUrl && (
                            <a href={`${API_URL}/${app.resumeUrl}`} target="_blank" rel="noreferrer"
                              className="btn-text" style={{ fontSize: '0.85rem', color: 'var(--primary-color)' }}>
                              📄 Resume
                            </a>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
          {jobs.length === 0 && (
            <div className="empty-state">
              <p>You haven't posted any jobs yet.</p>
              <button className="btn-primary" onClick={() => setShowForm(true)}>Post Your First Job</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
