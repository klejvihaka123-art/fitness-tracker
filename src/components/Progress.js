import React, { useState, useEffect } from 'react';

function Progress({ user }) {
  const [history, setHistory] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState('');

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem(`gym_history_${user.email}`)) || [];
    setHistory(savedHistory);

    // Kërkojmë në çdo stërvitje të kaluar për të gjetur ushtrimet që kemi provuar të paktën një herë
    const uniqueExercises = new Set();
    savedHistory.forEach(workout => {
      if (workout.results) {
        workout.results.forEach(res => {
          if (res.weight > 0) { // Vetëm ato që kanë peshë
            uniqueExercises.add(res.exerciseName);
          }
        });
      }
    });
    
    const exercisesList = Array.from(uniqueExercises).sort();
    setExercises(exercisesList);
    if (exercisesList.length > 0) {
      setSelectedExercise(exercisesList[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.email]);

  // Funksioni që filtron të dhënat vetëm për ushtrimin që kemi zgjedhur në menu
  const getProgressData = () => {
    if (!selectedExercise) return [];
    
    const data = [];
    history.forEach(workout => {
      if (workout.results) {
        const exerciseResult = workout.results.find(res => res.exerciseName === selectedExercise);
        if (exerciseResult && exerciseResult.weight > 0) {
          data.push({
            date: workout.date,
            weight: parseFloat(exerciseResult.weight) || 0,
            reps: parseInt(exerciseResult.reps) || 0,
            sets: parseInt(exerciseResult.sets) || 1
          });
        }
      }
    });
    
    // I rendisim nga stërvitja e parë tek e fundit, në mënyrë që të shohim rritjen në kohë
    return data.reverse();
  };

  const progressData = getProgressData();

  // Gjejmë peshën më të madhe që kemi ngritur ndonjëherë për të llogaritur sa i gjatë duhet të jetë shiriti i gjelbër
  const maxWeight = Math.max(...progressData.map(d => d.weight), 1);

  return (
    <div style={styles.container}>
      <h2 style={{ color: 'white', marginBottom: '30px' }}>Progresi (Overload)</h2>

      {exercises.length === 0 ? (
        <p style={{ color: '#888' }}>Nuk keni asnjë të dhënë stërvitore akoma. Pasi të përfundoni stërvitje me pesha, ato do të shfaqen këtu!</p>
      ) : (
        <>
          <div style={styles.filterBox}>
            <label style={styles.label}>Zgjidh Ushtrimin:</label>
            <select 
              style={styles.select} 
              value={selectedExercise} 
              onChange={(e) => setSelectedExercise(e.target.value)}
            >
              {exercises.map(ex => (
                <option key={ex} value={ex}>{ex}</option>
              ))}
            </select>
          </div>

          <div style={styles.chartContainer}>
            <h3 style={{ color: 'white', marginBottom: '20px' }}>Historiku i Peshave</h3>
            {progressData.length === 0 ? (
              <p style={{ color: '#888' }}>Nuk ka të dhëna për këtë ushtrim.</p>
            ) : (
              progressData.map((data, index) => {
                const widthPercent = Math.max((data.weight / maxWeight) * 100, 5); // Të paktën 5% që të duket bari
                return (
                  <div key={index} style={styles.barRow}>
                    <div style={styles.dateLabel}>{data.date.split(',')[0]}</div>
                    <div style={styles.barTrack}>
                      <div style={{ ...styles.barFill, width: `${widthPercent}%` }}>
                        <span style={styles.barText}>{data.weight} kg ({data.sets} sete x {data.reps} reps)</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '40px' },
  filterBox: { backgroundColor: '#111', padding: '20px', borderRadius: '15px', border: '1px solid #222', marginBottom: '30px' },
  label: { color: '#888', display: 'block', marginBottom: '10px', fontSize: '14px', fontWeight: 'bold' },
  select: { width: '100%', padding: '12px', backgroundColor: '#222', color: 'white', border: '1px solid #444', borderRadius: '8px' },
  chartContainer: { backgroundColor: '#111', padding: '30px', borderRadius: '15px', border: '1px solid #222' },
  barRow: { display: 'flex', alignItems: 'center', marginBottom: '15px', gap: '15px' },
  dateLabel: { color: '#888', width: '100px', fontSize: '12px' },
  barTrack: { flex: 1, backgroundColor: '#222', borderRadius: '8px', height: '30px', overflow: 'hidden' },
  barFill: { backgroundColor: '#4CAF50', height: '100%', display: 'flex', alignItems: 'center', transition: 'width 0.5s ease-in-out' },
  barText: { color: 'black', fontWeight: 'bold', fontSize: '12px', paddingLeft: '10px', whiteSpace: 'nowrap' }
};

export default Progress;
