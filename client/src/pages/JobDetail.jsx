import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import './Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const { user } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);
  const [showApply, setShowApply] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`${API_URL}/api/jobs/${id}`);
        const data = await res.json();
        if (res.ok) {
          setJob(data);
        } else {
          addToast(data.message || 'Job not found', 'error');
          navigate('/jobs');
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchJob();
  }, [id, navigate, addToast]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user || user.role !== 'candidate') {
      addToast('Please login as a candidate to apply.', 'error');
      return;
    }
    if (!resumeFile) {
      addToast('Please upload your resume', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('jobId', job._id);
    formData.append('resume', resumeFile);
    formData.append('coverLetter', coverLetter);

    try {
      const res = await fetch(`${API_URL}/api/applications`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${user.token}`
        },
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        addToast('Application submitted successfully! Check your email.', 'success');
        setShowApply(false);
      } else {
        addToast(data.message || 'Application failed', 'error');
      }
    } catch (error) {
      addToast('Server error during application', 'error');
    }
  };

  if (!job) return (
    <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
      Loading job details...
    </div>
  );

  return (
    <div className="dashboard-container" style={{ maxWidth: '1000px' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/jobs" style={{ color: 'var(--primary-color)', fontWeight: 500, fontSize: '0.9rem' }}>← Back to Jobs</Link>
      </div>

      {/* Header */}
      <div className="dashboard-header" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>{job.title}</h1>
          <p style={{ margin: 0, fontSize: '1.15rem', color: 'var(--text-secondary)' }}>
            {job.employer?.companyName} • 📍 {job.location}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="badge">{job.type}</span>
          <span className="badge badge-info">{job.salary || 'Salary not specified'}</span>
          <span className="badge" style={{ background: '#f0fdf4', color: '#15803d' }}>
            Posted {new Date(job.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', marginTop: '0.5rem' }}>
        {/* Left: Job Info */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ marginTop: 0, fontSize: '1.3rem', fontWeight: 700 }}>Job Description</h3>
          <p style={{ lineHeight: '1.7', whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }}>{job.description}</p>
          
          <h3 style={{ marginTop: '2rem', fontSize: '1.3rem', fontWeight: 700 }}>Requirements</h3>
          <p style={{ lineHeight: '1.7', whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }}>{job.requirements}</p>
        </div>

        {/* Right: Apply Card */}
        <div className="card" style={{ padding: '2rem', height: 'fit-content', position: 'sticky', top: '100px' }}>
          <h3 style={{ marginTop: 0, fontSize: '1.2rem', fontWeight: 700 }}>Interested?</h3>
          {showApply ? (
            <form onSubmit={handleApply} style={{ marginTop: '1rem' }}>
              <div className="form-group">
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Resume (File Upload) *</label>
                <input type="file" required accept=".pdf,.doc,.docx"
                  onChange={e => setResumeFile(e.target.files[0])} 
                  style={{ padding: '0.5rem' }} />
              </div>
              <div className="form-group">
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Cover Letter</label>
                <textarea rows="4" placeholder="Tell them why you're the perfect fit..."
                  value={coverLetter} onChange={e => setCoverLetter(e.target.value)}></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', marginBottom: '0.5rem' }}>Submit Application</button>
              <button type="button" className="btn-secondary" style={{ width: '100%' }} onClick={() => setShowApply(false)}>Cancel</button>
            </form>
          ) : (
            <>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Join {job.employer?.companyName} and help build the future. Apply now with your resume.
              </p>
              <button className="btn-primary" style={{ width: '100%' }} onClick={() => setShowApply(true)}>
                Apply Now →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
