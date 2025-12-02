// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { mockProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';


import hero from '../images/hero.jpg';
import catElectronics from '../images/cat-electronics.jpg';
import catFashion from '../images/cat-fashion.jpg';
import catHome from '../images/cat-home.jpg';
import catAccessories from '../images/cat-accessories.jpg';

const Home = () => {
  return (
    <div>
      {/* Hero Banner */}
      <div
        style={{
          background: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${hero}) center/cover no-repeat`,
          height: '100vh',
          minHeight: '520px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          backgroundAttachment: 'fixed',
        }}
      >
        <div style={{ maxWidth: '1000px', padding: '20px' }}>
          <h1
            style={{
              fontSize: '76px',
              fontWeight: 'bold',
              margin: '0 0 20px 0',
              textShadow: '0 6px 25px rgba(0,0,0,0.8)',
              letterSpacing: '1px',
            }}
          >
            Biggest Sale Ever!
          </h1>
          <p style={{ fontSize: '34px', margin: '0 0 40px 0', fontWeight: '500' }}>
            Up to 70% Off on Everything
          </p>
          <Link to="/products">
            <button
              style={{
                background: '#FFD814',
                color: '#0F1111',
                padding: '20px 80px',
                fontSize: '26px',
                fontWeight: 'bold',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                boxShadow: '0messe 15px 40px rgba(255,215,20,0.5)',
                transition: '0.3s',
              }}
              onMouseOver={(e) => (e.target.style.transform = 'scale(1.08)')}
              onMouseOut={(e) => (e.target.style.transform = 'scale(1)')}
            >
              Shop Now
            </button>
          </Link>
        </div>
      </div>

      {/* Today's Deals */}
      <div style={{ maxWidth: '1500px', margin: '80px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '36px', color: '#0F1111', marginBottom: '35px', fontWeight: '600' }}>
          Today's Hot Deals
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '30px',
          }}
        >
          {mockProducts.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      <div style={{ background: '#f8f8f8', padding: '90px 20px' }}>
        <div style={{ maxWidth: '1500px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '36px',
              color: '#0F1111',
              marginBottom: '60px',
              textAlign: 'center',
              fontWeight: '600',
            }}
          >
            Shop by Category
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '40px',
            }}
          >
            {[
              { name: 'Electronics', img: catElectronics },
              { name: 'Fashion', img: catFashion },
              { name: 'Home & Kitchen', img: catHome },
              { name: 'Accessories', img: catAccessories },
            ].map((cat, i) => (
              <div
                key={i}
                style={{
                  position: 'relative',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: '0 12px 35px rgba(0,0,0,0.2)',
                  cursor: 'pointer',
                  transition: '0.4s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-15px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  style={{ width: '100%', height: '360px', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
                    padding: '70px 30px 30px',
                    color: 'white',
                    fontSize: '32px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  {cat.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Sellers */}
      <div style={{ maxWidth: '1500px', margin: '80px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '36px', color: '#0F1111', marginBottom: '35px', fontWeight: '600' }}>
          Best Sellers
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '30px',
          }}
        >
          {mockProducts.slice(2, 10).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;