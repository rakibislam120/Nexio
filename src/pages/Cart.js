// src/pages/Cart.js
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { mockProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const recommended = mockProducts.slice(0, 4); 

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Your cart is empty</h2>
        <Link to="/products" style={{ color: '#007185', fontSize: '18px' }}>Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1300px', margin: '30px auto', padding: '0 20px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 350px',
        gap: '30px',
        '@media (max-width: 1024px)': { gridTemplateColumns: '1fr' }
      }}>
        {/* Cart Items */}
        <div>
          <h1 style={{ fontSize: '28px', marginBottom: '20px' }}>Shopping Cart</h1>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: '20px', padding: '20px 0', borderBottom: '1px solid #ddd', flexDirection: 'row', '@media (max-width: 768px)': { flexDirection: 'column' } }}>
              <img src={item.image} alt={item.name} style={{ width: '150px', height: '150px', objectFit: 'contain' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 10px 0' }}>{item.name}</h3>
                <p style={{ color: '#B12704', fontSize: '20px', fontWeight: 'bold' }}>৳{item.price}</p>
                <div style={{ margin: '15px 0' }}>
                  <select
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                    style={{ padding: '8px', borderRadius: '8px' }}
                  >
                    {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n}>{n}</option>)}
                  </select>
                  <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: '15px', color: '#007185', background: 'none', border: 'none', cursor: 'pointer' }}>
                    Delete
                  </button>
                </div>
              </div>
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>৳{item.price * item.quantity}</div>
            </div>
          ))}
        </div>

        {/* Checkout Box */}
        <div style={{ background: '#f8f8f8', padding: '25px', borderRadius: '10px', height: 'fit-content' }}>
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          <div style={{ fontSize: '18px', padding: '15px 0', borderBottom: '1px solid #ddd' }}>
            Subtotal ({cart.reduce((s,i) => s + i.quantity, 0)} items): <strong>৳{getTotal()}</strong>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            style={{
              width: '100%',
              background: '#FFD814',
              border: 'none',
              padding: '15px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: 'bold',
              marginTop: '20px',
              cursor: 'pointer'
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      {/* Recommended Products */}
      <div style={{ marginTop: '60px' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '20px', color: '#0F1111' }}>Recommended for You</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '20px',
          '@media (max-width: 768px)': { gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }
        }}>
          {recommended.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
};

export default Cart;