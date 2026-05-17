import React, { useState } from 'react';

function Login({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (name && email) {
      const userData = { name: name, email: email };
      onLogin(userData);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1 style={{ color: 'white' }}>FITNESS TRACKER</h1>
        <p style={{ color: '#888' }}>Hyni për të vazhduar</p>

        <form onSubmit={handleLogin}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Emri</label>
            <input 
              style={styles.input} 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Emri juaj"
              required 
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input 
              style={styles.input} 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Email-i juaj"
              required 
            />
          </div>
          <button type="submit" style={styles.button}>Hyni</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { height: '100vh', backgroundColor: '#000', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  box: { backgroundColor: '#111', padding: '40px', borderRadius: '20px', border: '1px solid #333', textAlign: 'center', width: '350px' },
  inputGroup: { textAlign: 'left', marginBottom: '20px' },
  label: { color: '#888', display: 'block', marginBottom: '5px', fontSize: '12px', fontWeight: 'bold' },
  input: { width: '100%', padding: '12px', backgroundColor: '#222', border: '1px solid #444', borderRadius: '8px', color: 'white', boxSizing: 'border-box' },
  button: { width: '100%', padding: '15px', backgroundColor: '#4CAF50', color: 'black', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }
};

export default Login;
