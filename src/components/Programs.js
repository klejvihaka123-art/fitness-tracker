import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Programs({ user }) {
  const [programs, setPrograms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newProgramName, setNewProgramName] = useState('');

  // Marrim programet e ruajtura nga localStorage kur hapet faqja
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(`gym_assistant_programs_${user.email}`)) || [];
    setPrograms(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.email]);

  // Funksioni për të shtuar një program të ri në listë
  const createProgram = () => {
    if (newProgramName) {
      const newProg = { id: Date.now(), name: newProgramName, exercises: [] };
      const updatedPrograms = [...programs, newProg];
      
      setPrograms(updatedPrograms);
      localStorage.setItem(`gym_assistant_programs_${user.email}`, JSON.stringify(updatedPrograms));
      
      setNewProgramName('');
      setShowModal(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ color: 'white' }}>Programet e Mia</h2>
        <button onClick={() => setShowModal(true)} style={styles.addBtn}>+ Program i Ri</button>
      </div>

      {/* Këtu shfaqim listën e programeve që kemi krijuar */}
      {programs.length === 0 ? (
        <p style={{ color: '#888' }}>Nuk keni asnjë program. Krijoni një të ri!</p>
      ) : (
        programs.map((prog) => (
          <Link to={`/programs/${prog.id}`} key={prog.id} style={styles.card}>
            <div>
              <h3 style={{ color: 'white', margin: '0 0 5px 0' }}>{prog.name}</h3>
              <p style={{ color: '#888', margin: 0, fontSize: '14px' }}>{prog.exercises.length} Ushtrime</p>
            </div>
            <span style={{ color: '#4CAF50' }}>Shiko &rarr;</span>
          </Link>
        ))
      )}

      {/* Dritarja (Modal) që hapet kur duam të shtojmë program */}
      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={{ color: 'white', marginBottom: '20px' }}>Krijo Program</h3>
            <input 
              style={styles.input} 
              value={newProgramName} 
              onChange={(e) => setNewProgramName(e.target.value)} 
              placeholder="p.sh. Push Day"
            />
            <div style={styles.modalActions}>
              <button onClick={createProgram} style={styles.saveBtn}>Ruaj</button>
              <button onClick={() => setShowModal(false)} style={styles.cancelBtn}>Anulo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  addBtn: { backgroundColor: '#4CAF50', color: 'black', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#111', padding: '20px', borderRadius: '15px', border: '1px solid #222', marginBottom: '15px', textDecoration: 'none' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 },
  modal: { backgroundColor: '#111', padding: '30px', borderRadius: '20px', width: '350px', border: '1px solid #333' },
  input: { width: '100%', padding: '12px', backgroundColor: '#222', border: '1px solid #444', borderRadius: '8px', color: 'white', marginBottom: '20px', boxSizing: 'border-box' },
  modalActions: { display: 'flex', gap: '10px' },
  saveBtn: { flex: 1, backgroundColor: '#4CAF50', color: 'black', padding: '10px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' },
  cancelBtn: { flex: 1, backgroundColor: '#333', color: 'white', padding: '10px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }
};

export default Programs;
