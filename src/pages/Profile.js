// src/pages/Profile.js
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';   

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) return <div style={{ textAlign: 'center', padding: '100px' }}>Please login first</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '30px' }}>Your Account</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px'
      }}>
      
        <div style={{ background: 'white', padding: '25px', border: '1px solid #ddd', borderRadius: '10px' }}>
          <h3>Wishlist</h3>
          <p>No items in wishlist</p>
          <Link to="/products" style={{ color: '#0066c0' }}>Browse Products</Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;