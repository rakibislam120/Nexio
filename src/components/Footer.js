// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      background: '#232F3E',
      color: 'white',
      padding: '50px 20px 20px',
      marginTop: '50px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '1500px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px' }}>
        {['Get to Know Us', 'Make Money with Us', 'Payment Products', 'Let Us Help You'].map((title, i) => (
          <div key={i}>
            <h3 style={{ fontWeight: 'bold', marginBottom: '15px' }}>{title}</h3>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', lineHeight: '2' }}>
              <li><a href="#" style={{ color: '#ddd', textDecoration: 'none' }}>About Us</a></li>
              <li><a href="#" style={{ color: '#ddd', textDecoration: 'none' }}>Careers</a></li>
              <li><a href="#" style={{ color: '#ddd', textDecoration: 'none' }}>Press Releases</a></li>
              <li><a href="#" style={{ color: '#ddd', textDecoration: 'none' }}>Amazon Science</a></li>
            </ul>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', paddingTop: '30px', borderTop: '1px solid #3a4553', marginTop: '40px', fontSize: '14px' }}>
        © 2025 E-Shop, Inc. or its affiliates
      </div>
    </footer>
  );
};

export default Footer;