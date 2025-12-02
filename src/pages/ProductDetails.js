// src/pages/ProductDetails.js
import React, { useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { mockProducts } from '../data/mockData';
import { CartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const product = mockProducts.find(p => p.id === parseInt(id));
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  if (!product) return <div style={{ textAlign: 'center', padding: '100px' }}>Product not found</div>;

  const relatedProducts = mockProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div style={{ maxWidth: '1500px', margin: '0 auto', padding: '30px 20px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '40px',
        '@media (max-width: 1024px)': { gridTemplateColumns: '1fr 1fr' },
        '@media (max-width: 768px)': { gridTemplateColumns: '1fr' }
      }}>
        {/* Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', maxHeight: '500px', objectFit: 'contain', background: '#f8f8f8', borderRadius: '10px' }}
          />
        </div>

        {/* Details */}
        <div>
          <h1 style={{ fontSize: '28px', margin: '0 0 15px 0', color: '#0F1111', '@media (max-width: 768px)': { fontSize: '24px' } }}>{product.name}</h1>
          <div style={{ color: '#B12704', fontSize: '24px', fontWeight: 'bold', margin: '15px 0' }}>
            ৳{product.price}
          </div>
          <p style={{ color: '#565959', lineHeight: '1.6', margin: '20px 0' }}>
            {product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '8px', margin: '20px 0' }}>
            <p style={{ margin: '8px 0', color: '#0F1111' }}>
              <strong>In Stock</strong> — Ready to ship
            </p>
            <p style={{ margin: '8px 0', color: '#007185' }}>Free Delivery by tomorrow</p>
          </div>

          <div style={{ marginTop: '30px' }}>
            <h2>Customer Reviews</h2>
            <div style={{ display: 'flex', gap: '5px', fontSize: '20px' }}>★★★★☆ 4.2 (342 reviews)</div>
            <div style={{ marginTop: '20px' }}>
              <p>"Great product!" - User1</p>
              <p>"Worth the price." - User2</p>
            </div>
          </div>
        </div>

        {/* Buy Box */}
        <div style={{ background: 'white', border: '1px solid #ddd', borderRadius: '10px', padding: '25px', height: 'fit-content', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#B12704', marginBottom: '15px' }}>
            ৳{product.price}
          </div>

          <div style={{ margin: '20px 0' }}>
            <label style={{ display: 'block', marginBottom: '10px' }}>Quantity:</label>
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              style={{ padding: '10px', width: '100%', borderRadius: '8px', border: '1px solid #ddd' }}
            >
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          <button
            onClick={() => addToCart(product, quantity)}
            style={{
              width: '100%',
              background: '#FFD814',
              border: 'none',
              padding: '15px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '10px'
            }}
            onMouseOver={e => e.target.style.background = '#f7ca00'}
            onMouseOut={e => e.target.style.background = '#FFD814'}
          >
            Add to Cart
          </button>

          <button
            style={{
              width: '100%',
              background: '#FFA41C',
              border: 'none',
              padding: '15px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Related Products Section */}
      <div style={{ marginTop: '60px' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '20px', color: '#0F1111' }}>Related Products</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '20px',
          '@media (max-width: 768px)': { gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }
        }}>
          {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;