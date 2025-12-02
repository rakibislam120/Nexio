// src/pages/Register.js
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = () => {
    if (name && email && password) {
      register(email, password, name);
      navigate('/');
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', border: '1px solid #ddd', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', '@media (max-width: 768px)': { margin: '20px', padding: '20px' } }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '28px', color: '#111' }}>Create Account</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>Your Name</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #a6a6a6' }} />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #a6a6a6' }} />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #a6a6a6' }} placeholder="At least 6 characters" />
      </div>

      <button onClick={handleRegister} style={{ width: '100%', background: '#FFD814', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
        Create Account
      </button>

      <p style={{ marginTop: '30px', fontSize: '14px', textAlign: 'center' }}>
        Already have an account? <Link to="/login" style={{ color: '#0066c0', fontWeight: 'bold' }}>Sign In</Link>
      </p>
    </div>
  );
};

export default Register;