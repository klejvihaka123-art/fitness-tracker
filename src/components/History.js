import React, { useState, useEffect } from 'react';

function History({ user }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem(`gym_history_${user.email}`)) || [];
    // I rendisim në të kundërt (reverse) në mënyrë që stërvitja e fundit të dalë gjithmonë në fillim të listës
    setHistory(savedHistory.reverse());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.email]);

  return (
    <div style={styles.container}>
      <h2 style={{ color: 'white', marginBottom: '30px' }}>Historia e Stërvitjeve</h2>

      {history.length === 0 ? (
        <p style={{ color: '#888' }}>Nuk keni kryer asnjë stërvitje akoma.</p>
      ) : (
        history.map((workout) => (
          <div key={workout.id} style={styles.card}>
            <div style={styles.header}>
              <h3 style={{ color: '#4CAF50', margin: 0 }}>{workout.programName}</h3>
              <span style={{ color: '#888', fontSize: '12px' }}>{workout.date}</span>
            </div>
            
            <div style={styles.resultsList}>
              {workout.results && workout.results.map((res, index) => (
                <div key={index} style={styles.resultRow}>
                  <span style={{ color: 'white' }}>{res.exerciseName}</span>
                  <span style={{ color: '#888' }}>{res.sets || 1} sete x {res.reps} reps x {res.weight} kg</span>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: { padding: '40px' },
  card: { backgroundColor: '#111', padding: '20px', borderRadius: '15px', border: '1px solid #222', marginBottom: '20px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', borderBottom: '1px solid #333', paddingBottom: '10px' },
  resultsList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  resultRow: { display: 'flex', justifyContent: 'space-between', fontSize: '14px' }
};

export default History;
