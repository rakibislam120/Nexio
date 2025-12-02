// src/components/Header.js
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  return (
    <header style={{
      background: '#131921',
      color: 'white',
      padding: '8px 20px',
      fontFamily: 'Arial, sans-serif',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1500px', margin: '0 auto' }}>
        
     
        <Link to="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center' }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            margin: 0,
            letterSpacing: '1px',
            background: 'linear-gradient(90deg, #FF9900, #FFB84D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            Nexio
          </h1>
          <span style={{
            fontSize: '14px',
            marginLeft: '6px',
            background: '#febd69',
            color: '#0F1111',
            padding: '2px 8px',
            borderRadius: '4px',
            fontWeight: 'bold'
          }}>.com</span>
        </Link>

        {/* Search Bar */}
        <div style={{ flex: 1, maxWidth: '600px', margin: '0 20px', display: 'flex' }}>
          <input
            type="text"
            placeholder="Search products..."
            style={{
              flex: 1,
              padding: '10px 15px',
              border: 'none',
              borderRadius: '4px 0 0 4px',
              fontSize: '16px'
            }}
          />
          <button style={{
            background: '#febd69',
            border: 'none',
            padding: '0 15px',
            borderRadius: '0 4px 4px 0',
            cursor: 'pointer'
          }}>
            <span style={{ fontSize: '20px', color: '#0F1111' }}>Search</span>
          </button>
        </div>

        {/* Right Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '14px' }}>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '12px' }}>Hello, {user ? user.name : 'Guest'}</div>
            <Link to={user ? "/profile" : "/login"} style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
              {user ? 'Account & Lists' : 'Sign In'}
            </Link>
          </div>

          <Link to="/orders" style={{ color: 'white', textDecoration: 'none' }}>
            <div style={{ fontSize: '12px' }}>Returns</div>
            <div style={{ fontWeight: 'bold' }}>& Orders</div>
          </Link>

          <Link to="/cart" style={{ position: 'relative', color: 'white', textDecoration: 'none' }}>
            <span style={{ fontSize: '30px' }}>Cart</span>
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-10px',
              background: '#f08804',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {cart.length}
            </span>
            <div style={{ fontWeight: 'bold', marginTop: '-5px' }}>Cart</div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;