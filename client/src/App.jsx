import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/jobs" element={<div style={{padding: '4rem', textAlign: 'center'}}><h2>Job Listings Coming Soon</h2></div>} />
              <Route path="/employer-dashboard" element={<div style={{padding: '4rem', textAlign: 'center'}}><h2>Employer Dashboard Coming Soon</h2></div>} />
              <Route path="/candidate-dashboard" element={<div style={{padding: '4rem', textAlign: 'center'}}><h2>Candidate Dashboard Coming Soon</h2></div>} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
