import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import { EXERCISE_DATABASE } from '../exercisesData';

function ProgramDetails({ user }) {
  const { id } = useParams(); // Merr ID-në nga URL
  const navigate = useNavigate();
  
  const [program, setProgram] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Chest");
  const [selectedExercise, setSelectedExercise] = useState("Barbell Bench Press");

  // Gjej programin nga localStorage kur hapet faqja
  useEffect(() => {
    const savedPrograms = JSON.parse(localStorage.getItem(`gym_assistant_programs_${user.email}`)) || [];
    const foundProgram = savedPrograms.find(p => p.id === parseInt(id));
    if (foundProgram) {
      setProgram(foundProgram);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user.email]);

  // Përditëso ushtrimin e parë në formë kur ndërrojmë kategorinë e muskujve
  const filteredExercises = EXERCISE_DATABASE.filter(ex => ex.category === selectedCategory);
  
  useEffect(() => {
    if (filteredExercises.length > 0) {
      setSelectedExercise(filteredExercises[0].name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  // Funksioni për të shtuar ushtrimin e zgjedhur brenda këtij programi
  const addExercise = () => {
    const savedPrograms = JSON.parse(localStorage.getItem(`gym_assistant_programs_${user.email}`)) || [];
    const updatedPrograms = savedPrograms.map(p => {
      if (p.id === program.id) {
        const newExercise = { id: Date.now(), name: selectedExercise };
        const updatedProgram = { ...p, exercises: [...p.exercises, newExercise] };
        setProgram(updatedProgram); // Përditëso UI-në
        return updatedProgram;
      }
      return p;
    });

    localStorage.setItem(`gym_assistant_programs_${user.email}`, JSON.stringify(updatedPrograms));
    setShowAddForm(false);
  };

  // Fshi një ushtrim specifik nga programi
  const removeExercise = (exerciseId) => {
    const savedPrograms = JSON.parse(localStorage.getItem(`gym_assistant_programs_${user.email}`)) || [];
    const updatedPrograms = savedPrograms.map(p => {
      if (p.id === program.id) {
        const updatedExercises = p.exercises.filter(ex => ex.id !== exerciseId);
        const updatedProgram = { ...p, exercises: updatedExercises };
        setProgram(updatedProgram);
        return updatedProgram;
      }
      return p;
    });

    localStorage.setItem(`gym_assistant_programs_${user.email}`, JSON.stringify(updatedPrograms));
  };

  // Funksioni që fshin të gjithë programin përfundimisht
  const deleteProgram = () => {
    const confirmDelete = window.confirm("Jeni i sigurt që doni të fshini këtë program?");
    if (confirmDelete) {
      const savedPrograms = JSON.parse(localStorage.getItem(`gym_assistant_programs_${user.email}`)) || [];
      const updatedPrograms = savedPrograms.filter(p => p.id !== program.id);
      localStorage.setItem(`gym_assistant_programs_${user.email}`, JSON.stringify(updatedPrograms));
      navigate('/programs'); // Kthehu tek faqja e programeve
    }
  };

  if (!program) return <div style={styles.container}><h2 style={{color: 'white'}}>Po ngarkohet...</h2></div>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/programs')} style={styles.backBtn}>&larr; Kthehu</button>
      
      <div style={styles.header}>
        <h2 style={{ color: 'white' }}>{program.name}</h2>
        <button onClick={deleteProgram} style={styles.deleteBtn}>Fshi Programin</button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setShowAddForm(!showAddForm)} style={styles.addBtn}>
          {showAddForm ? 'Mbyll' : '+ Shto Ushtrim'}
        </button>
      </div>

      {/* Dritarja e vogël që shfaqet kur klikojmë Shto Ushtrim */}
      {showAddForm && (
        <div style={styles.formBox}>
          <select 
            style={styles.select} 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="Chest">Kraharori</option>
            <option value="Back">Shpina</option>
            <option value="Legs">Këmbët</option>
            <option value="Shoulders">Supet</option>
            <option value="Arms">Krahët</option>
            <option value="Core">Barku</option>
          </select>

          <select 
            style={styles.select} 
            value={selectedExercise} 
            onChange={(e) => setSelectedExercise(e.target.value)}
          >
            {filteredExercises.map(ex => (
              <option key={ex.name} value={ex.name}>{ex.name}</option>
            ))}
          </select>
          <button onClick={addExercise} style={styles.saveBtn}>Shto në Program</button>
        </div>
      )}

      {/* Lista e ushtrimeve */}
      {program.exercises.length === 0 ? (
        <p style={{ color: '#888' }}>Ky program nuk ka asnjë ushtrim akoma.</p>
      ) : (
        <div style={styles.exerciseList}>
          {program.exercises.map(ex => (
            <div key={ex.id} style={styles.exerciseCard}>
              <h4 style={{ color: 'white', margin: 0 }}>{ex.name}</h4>
              <button onClick={() => removeExercise(ex.id)} style={styles.removeExBtn}>✕</button>
            </div>
          ))}
        </div>
      )}

      {/* Butoni për të filluar stërvitjen */}
      {program.exercises.length > 0 && (
        <Link to={`/active-workout/${program.id}`} style={styles.startBtn}>
          Fillo Stërvitjen!
        </Link>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '40px' },
  backBtn: { backgroundColor: 'transparent', color: '#888', border: 'none', cursor: 'pointer', marginBottom: '20px', fontSize: '16px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  deleteBtn: { backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  addBtn: { backgroundColor: '#333', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  formBox: { backgroundColor: '#111', padding: '20px', borderRadius: '15px', border: '1px solid #222', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  select: { width: '100%', padding: '12px', backgroundColor: '#222', color: 'white', border: '1px solid #444', borderRadius: '8px' },
  saveBtn: { backgroundColor: '#4CAF50', color: 'black', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  exerciseList: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '40px' },
  exerciseCard: { backgroundColor: '#1a1a1a', padding: '15px', borderRadius: '10px', border: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  removeExBtn: { backgroundColor: 'transparent', color: '#ff4d4d', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' },
  startBtn: { display: 'block', textAlign: 'center', backgroundColor: '#4CAF50', color: 'black', padding: '15px', borderRadius: '15px', textDecoration: 'none', fontWeight: 'bold', fontSize: '18px' }
};

export default ProgramDetails;
