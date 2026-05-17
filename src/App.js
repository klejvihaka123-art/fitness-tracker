import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

// Importojmë faqet e aplikacionit (Komponentët)
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Programs from './components/Programs';
import ProgramDetails from './components/ProgramDetails';
import ActiveWorkout from './components/ActiveWorkout';
import History from './components/History';
import Progress from './components/Progress';

function App() {
  const [user, setUser] = useState(null);

  // Shikojmë nëse përdoruesi ka bërë login më parë duke lexuar nga localStorage
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('gym_assistant_user'));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('gym_assistant_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gym_assistant_user');
  };

  // Nëse nuk kemi bërë login, shfaqim vetëm formën e hyrjes
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div style={styles.layout}>
        {/* Menuja Anësore */}
        <nav style={styles.sidebar}>
          <div style={styles.logoBox}>
            <h2 style={{ color: '#4CAF50', margin: 0 }}>FITNESS</h2>
            <h2 style={{ color: 'white', margin: 0 }}>TRACKER</h2>
          </div>
          
          <div style={styles.navLinks}>
            <Link to="/" style={styles.link}>Kreu</Link>
            <Link to="/programs" style={styles.link}>Programet</Link>
            <Link to="/history" style={styles.link}>Historia</Link>
            <Link to="/progress" style={styles.link}>Progresi</Link>
          </div>

          <div style={styles.userBox}>
            <p style={{ color: 'white', fontWeight: 'bold', margin: '0 0 10px 0' }}>{user.name}</p>
            <button onClick={handleLogout} style={styles.logoutBtn}>Dil</button>
          </div>
        </nav>

        {/* Pjesa ku ngarkohen faqet e ndryshme (Routes) */}
        <div style={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/programs" element={<Programs user={user} />} />
            <Route path="/programs/:id" element={<ProgramDetails user={user} />} />
            <Route path="/active-workout/:id" element={<ActiveWorkout user={user} />} />
            <Route path="/history" element={<History user={user} />} />
            <Route path="/progress" element={<Progress user={user} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

// CSS për strukturën e faqes
const styles = {
  layout: { display: 'flex', minHeight: '100vh', backgroundColor: '#000', fontFamily: 'sans-serif' },
  sidebar: { width: '250px', backgroundColor: '#111', borderRight: '1px solid #222', position: 'fixed', height: '100vh', display: 'flex', flexDirection: 'column' },
  logoBox: { padding: '40px 20px', textAlign: 'center', borderBottom: '1px solid #222' },
  navLinks: { padding: '20px 0', display: 'flex', flexDirection: 'column' },
  link: { color: '#888', textDecoration: 'none', padding: '15px 30px', fontWeight: 'bold', display: 'block', borderBottom: '1px solid #1a1a1a' },
  userBox: { marginTop: 'auto', padding: '30px', borderTop: '1px solid #222', textAlign: 'center' },
  logoutBtn: { backgroundColor: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer' },
  mainContent: { marginLeft: '250px', flex: 1, backgroundColor: '#000' }
};

export default App;