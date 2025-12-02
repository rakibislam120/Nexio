// src/components/ProductCard.js
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s',
      cursor: 'pointer'
    }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
       onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
      
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img 
          src={product.image} 
          alt={product.name}
          style={{ width: '100%', height: '250px', objectFit: 'contain', background: '#f8f8f8' }}
        />
        <div style={{ padding: '15px' }}>
          <h3 style={{ fontSize: '16px', margin: '0 0 10px 0', color: '#0F1111', height: '48px', overflow: 'hidden' }}>
            {product.name}
          </h3>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#B12704' }}>
            ৳{product.price}
          </div>
          <div style={{ color: '#007185', fontSize: '14px', margin: '5px 0' }}>
            Free Delivery
          </div>
        </div>
      </Link>

      <div style={{ padding: '0 15px 15px' }}>
        <button
          onClick={() => addToCart(product)}
          style={{
            width: '100%',
            background: '#FFD814',
            border: 'none',
            padding: '12px',
            borderRadius: '50px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '15px'
          }}
          onMouseOver={e => e.target.style.background = '#f7ca00'}
          onMouseOut={e => e.target.style.background = '#FFD814'}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;