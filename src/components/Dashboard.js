import React, { useState, useEffect } from 'react';

function Dashboard({ user }) {
  const [history, setHistory] = useState([]);
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem(`gym_history_${user.email}`)) || [];
    const savedPrograms = JSON.parse(localStorage.getItem(`gym_assistant_programs_${user.email}`)) || [];
    setHistory(savedHistory);
    setPrograms(savedPrograms);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.email]);

  return (
    <div style={styles.container}>
      <h2 style={{ color: 'white', marginBottom: '30px' }}>Mirësevjen, {user.name}!</h2>
      
      <div style={styles.grid}>
        <div style={styles.card}>
          <h1 style={styles.value}>{history.length}</h1>
          <p style={styles.label}>Stërvitje të Kryera</p>
        </div>
        <div style={styles.card}>
          <h1 style={styles.value}>{programs.length}</h1>
          <p style={styles.label}>Programe të Krijuara</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '40px' },
  grid: { display: 'flex', gap: '20px' },
  card: { backgroundColor: '#111', padding: '30px', borderRadius: '20px', border: '1px solid #222', flex: 1, textAlign: 'center' },
  value: { color: '#4CAF50', fontSize: '40px', margin: '0 0 10px 0' },
  label: { color: '#888', textTransform: 'uppercase', fontSize: '12px', fontWeight: 'bold', margin: 0 }
};

export default Dashboard;
