import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import './Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const CandidateDashboard = () => {
  const [applications, setApplications] = useState([]);
  const { user, login } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);
  const [profileData, setProfileData] = useState({ name: '', profileSummary: '' });
  const [editingProfile, setEditingProfile] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileData({ name: user.name || '', profileSummary: user.profileSummary || '' });
    }
  }, [user]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch(`${API_URL}/api/applications/me`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) setApplications(data);
      } catch (error) {
        console.error('Failed to fetch applications', error);
      }
    };
    if (user?.token) fetchApplications();
  }, [user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify(profileData)
      });
      const data = await res.json();
      if (res.ok) {
        login({ ...user, name: data.name, profileSummary: data.profileSummary });
        setEditingProfile(false);
        addToast('Profile updated successfully!', 'success');
      } else {
        addToast(data.message || 'Failed to update profile', 'error');
      }
    } catch (error) {
      addToast('Server error', 'error');
    }
  };

  const statusClass = (status) => {
    const map = { Pending: 'status-pending', Reviewed: 'status-reviewed', Accepted: 'status-accepted', Rejected: 'status-rejected' };
    return map[status] || '';
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Candidate Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
      </div>

      {/* Profile Section */}
      <div className="profile-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0 }}>Your Profile</h3>
          <button className="btn-outline" style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem' }}
            onClick={() => setEditingProfile(!editingProfile)}>
            {editingProfile ? 'Cancel' : '✏️ Edit'}
          </button>
        </div>
        {editingProfile ? (
          <form className="profile-form" onSubmit={handleProfileUpdate}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={profileData.name}
                onChange={e => setProfileData({ ...profileData, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Profile Summary</label>
              <textarea rows="3" placeholder="Tell employers about your skills and experience..."
                value={profileData.profileSummary}
                onChange={e => setProfileData({ ...profileData, profileSummary: e.target.value })} />
            </div>
            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Save Changes</button>
          </form>
        ) : (
          <div>
            <p style={{ marginBottom: '0.5rem' }}><strong>Name:</strong> {user?.name}</p>
            <p style={{ marginBottom: '0.5rem' }}><strong>Email:</strong> {user?.email}</p>
            <p><strong>Summary:</strong> {user?.profileSummary || <span style={{ color: 'var(--text-muted)' }}>No summary added yet. Click Edit to add one.</span>}</p>
          </div>
        )}
      </div>

      {/* Applications */}
      <div className="dashboard-content">
        <h3>Your Applications ({applications.length})</h3>
        <div className="jobs-list">
          {applications.map(app => (
            <div key={app._id} className="dashboard-job-card">
              <div className="job-info">
                <h4>{app.job?.title}</h4>
                <p><strong>{app.job?.employer?.companyName}</strong> — {app.job?.location}</p>
              </div>
              <div className="job-stats">
                <span className={`badge ${statusClass(app.status)}`}>
                  {app.status}
                </span>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                  {new Date(app.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
          ))}
          {applications.length === 0 && (
            <div className="empty-state">
              <p>You haven't applied to any jobs yet. Start exploring!</p>
              <a href="/jobs" className="btn-primary" style={{ display: 'inline-block', marginTop: '0.5rem' }}>Browse Jobs</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
