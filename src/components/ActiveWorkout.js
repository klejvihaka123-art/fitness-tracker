import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ActiveWorkout({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [program, setProgram] = useState(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [sets, setSets] = useState('');
  
  // Krijojmë një listë (array) bosh për të ruajtur të dhënat e stërvitjes që po bëjmë tani
  const [workoutResults, setWorkoutResults] = useState([]);

  useEffect(() => {
    const savedPrograms = JSON.parse(localStorage.getItem(`gym_assistant_programs_${user.email}`)) || [];
    const foundProgram = savedPrograms.find(p => p.id === parseInt(id));
    if (foundProgram) {
      setProgram(foundProgram);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user.email]);

  if (!program) return <div style={styles.container}><h2 style={{color: 'white'}}>Po ngarkohet...</h2></div>;

  const currentExercise = program.exercises[currentExerciseIndex];

  // Funksioni që merr peshën e shkruar dhe e shton në listën tonë të rezultateve
  const handleSaveSet = () => {
    if (!weight || !reps || !sets) {
      alert("Ju lutem plotësoni setet, peshën dhe përsëritjet!");
      return;
    }

    const newResult = {
      exerciseName: currentExercise.name,
      sets: sets,
      weight: weight,
      reps: reps
    };

    setWorkoutResults([...workoutResults, newResult]);
    setSets('');
    setWeight('');
    setReps('');

    // Nëse ka ende ushtrime në listë, kalo te tjetri. Nëse mbaruan, ruaj stërvitjen.
    if (currentExerciseIndex < program.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      finishWorkout([...workoutResults, newResult]);
    }
  };

  const finishWorkout = (finalResults) => {
    const savedHistory = JSON.parse(localStorage.getItem(`gym_history_${user.email}`)) || [];
    
    const completedWorkout = {
      id: Date.now(),
      date: new Date().toLocaleDateString('sq-AL'),
      programName: program.name,
      results: finalResults
    };

    localStorage.setItem(`gym_history_${user.email}`, JSON.stringify([...savedHistory, completedWorkout]));
    alert("Stërvitja përfundoi me sukses dhe u ruajt në Histori!");
    navigate('/dashboard'); // Kthehu tek Dashboard
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={{ color: '#888', margin: 0 }}>Po stërviteni:</h3>
        <h2 style={{ color: 'white', margin: '5px 0' }}>{program.name}</h2>
      </div>

      <div style={styles.progress}>
        <span style={{ color: '#4CAF50', fontWeight: 'bold' }}>
          Ushtrimi {currentExerciseIndex + 1} nga {program.exercises.length}
        </span>
      </div>

      <div style={styles.card}>
        <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '30px' }}>{currentExercise.name}</h1>
        
        <div style={styles.inputRow}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Setet</label>
            <input 
              type="number" 
              style={styles.input} 
              value={sets} 
              onChange={(e) => setSets(e.target.value)} 
              placeholder="psh. 3"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Pesha (kg)</label>
            <input 
              type="number" 
              style={styles.input} 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)} 
              placeholder="psh. 60"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Përsëritjet</label>
            <input 
              type="number" 
              style={styles.input} 
              value={reps} 
              onChange={(e) => setReps(e.target.value)} 
              placeholder="psh. 10"
            />
          </div>
        </div>

        <button onClick={handleSaveSet} style={styles.saveBtn}>
          {currentExerciseIndex === program.exercises.length - 1 ? 'Ruaj dhe Mbaro' : 'Ruaj dhe Vazhdo'}
        </button>
      </div>
      
      <button onClick={() => navigate('/programs')} style={styles.cancelBtn}>Anulo Stërvitjen</button>
    </div>
  );
}

const styles = {
  container: { padding: '40px' },
  header: { marginBottom: '20px', textAlign: 'center' },
  progress: { textAlign: 'center', marginBottom: '30px', fontSize: '14px' },
  card: { backgroundColor: '#111', padding: '30px', borderRadius: '20px', border: '1px solid #222' },
  inputRow: { display: 'flex', gap: '20px', marginBottom: '30px' },
  inputGroup: { flex: 1 },
  label: { color: '#888', display: 'block', marginBottom: '10px', fontSize: '14px', fontWeight: 'bold' },
  input: { width: '100%', padding: '15px', backgroundColor: '#222', border: '1px solid #444', borderRadius: '10px', color: 'white', fontSize: '18px', textAlign: 'center', boxSizing: 'border-box' },
  saveBtn: { width: '100%', padding: '20px', backgroundColor: '#4CAF50', color: 'black', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer' },
  cancelBtn: { width: '100%', padding: '15px', backgroundColor: 'transparent', color: '#ff4d4d', border: 'none', marginTop: '20px', cursor: 'pointer', fontWeight: 'bold' }
};

export default ActiveWorkout;
