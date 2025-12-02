// src/pages/Login.js
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (login(email, password)) {
      navigate('/');
    } else {
      alert('Wrong email or password! Try: test@example.com / password');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', border: '1px solid #ddd', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', '@media (max-width: 768px)': { margin: '20px', padding: '20px' } }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '28px', color: '#111' }}>Sign In</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #a6a6a6' }} placeholder="Enter your email" />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #a6a6a6' }} placeholder="Enter password" />
      </div>

      <button onClick={handleLogin} style={{ width: '100%', background: '#FFD814', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
        Continue
      </button>

      <p style={{ marginTop: '30px', fontSize: '14px', textAlign: 'center' }}>
        New to E-Shop? <Link to="/register" style={{ color: '#0066c0', fontWeight: 'bold' }}>Create your account</Link>
      </p>
    </div>
  );
};

export default Login;