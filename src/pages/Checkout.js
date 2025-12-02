// src/pages/Checkout.js
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
  const { cart, getTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const handlePlaceOrder = () => {
    if (!user) {
      alert('Please login first!');
      navigate('/login');
      return;
    }
    if (!address.trim()) {
      alert('Please enter delivery address');
      return;
    }
    alert(`Order placed successfully! Total: ৳${getTotal()}`);
    navigate('/orders');
  };

  return (
    <div style={{ maxWidth: '1300px', margin: '30px auto', padding: '0 20px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 400px',
        gap: '40px',
        '@media (max-width: 1024px)': { gridTemplateColumns: '1fr' }
      }}>
        {/* Left - Form */}
        <div>
          <h1 style={{ fontSize: '28px', marginBottom: '20px' }}>Checkout</h1>

          <div style={{ background: 'white', padding: '25px', border: '1px solid #ddd', borderRadius: '10px', marginBottom: '20px' }}>
            <h2 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>1. Delivery Address</h2>
            <textarea
              placeholder="Enter your full address (House, Road, Area, City)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{ width: '100%', height: '120px', padding: '15px', borderRadius: '8px', border: '1px solid #ddd', marginTop: '15px', fontSize: '16px' }}
            />
          </div>

          <div style={{ background: 'white', padding: '25px', border: '1px solid #ddd', borderRadius: '10px' }}>
            <h2 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>2. Payment Method</h2>
            <div style={{ marginTop: '15px' }}>
              {['COD', 'bKash', 'Nagad', 'Rocket', 'Credit/Debit Card'].map((method) => (
                <label key={method} style={{ display: 'block', margin: '15px 0', fontSize: '17px' }}>
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ marginRight: '10px', transform: 'scale(1.2)' }}
                  />
                  <strong>{method === 'COD' ? 'Cash on Delivery' : method}</strong>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Section: Order Items Review */}
          <div style={{ background: 'white', padding: '25px', border: '1px solid #ddd', borderRadius: '10px', marginTop: '20px' }}>
            <h2 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>3. Review Items</h2>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: '15px', margin: '15px 0' }}>
                <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                <div>
                  <p>{item.name} x {item.quantity}</p>
                  <p>৳{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Summary */}
        <div style={{ background: '#f8f8f8', padding: '25px', borderRadius: '10px', height: 'fit-content', position: 'sticky', top: '100px' }}>
          <h2 style={{ marginTop: 0 }}>Order Summary</h2>
          <div style={{ fontSize: '16px', lineHeight: '2' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Items ({cart.reduce((a, i) => a + i.quantity, 0)}):</span>
              <span>৳{getTotal()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Delivery Charge:</span>
              <span style={{ color: '#B12704' }}>Free</span>
            </div>
            <div style={{ borderTop: '2px solid #ddd', paddingTop: '10px', fontSize: '20px', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
              <span>Total:</span>
              <span style={{ color: '#B12704' }}>৳{getTotal()}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            style={{
              width: '100%',
              background: '#FFD814',
              border: 'none',
              padding: '18px',
              borderRadius: '50px',
              fontSize: '20px',
              fontWeight: 'bold',
              marginTop: '25px',
              cursor: 'pointer'
            }}
            onMouseOver={e => e.target.style.background = '#f7ca00'}
            onMouseOut={e => e.target.style.background = '#FFD814'}
          >
            Place Your Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;