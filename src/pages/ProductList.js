// src/pages/ProductList.js
import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { mockProducts, mockCategories } from '../data/mockData';

const ProductList = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filtered = mockProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (!selectedCategory || p.category === selectedCategory)
  );

  return (
    <div style={{ maxWidth: '1500px', margin: '0 auto', padding: '20px' }}>
      {/* Search & Filter */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', color: '#0F1111', margin: '0 0 15px 0' }}>
          All Products
        </h1>
        <div style={{ display: 'flex', gap: '15px', flexDirection: 'row', '@media (max-width: 768px)': { flexDirection: 'column' } }}>
          <input
            type="text"
            placeholder="Search in products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: '12px 15px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              padding: '12px 15px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              background: 'white',
              width: '200px',
              '@media (max-width: 768px)': { width: '100%' }
            }}
          >
            <option value="">All Categories</option>
            {mockCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <p style={{ color: '#565959', marginBottom: '20px' }}>
        {filtered.length} results found
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '25px',
        '@media (max-width: 768px)': { gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }
      }}>
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px', color: '#565959' }}>
          <h2>No products found</h2>
          <p>Try adjusting your search or filters</p>
        </div>
      )}

      {/* Additional Section: Popular Searches */}
      <div style={{ marginTop: '50px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '15px' }}>Popular Searches</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['Headphones', 'Shoes', 'Backpack', 'Speaker'].map(term => (
            <button key={term} onClick={() => setSearch(term)} style={{ background: '#f0f0f0', padding: '8px 15px', borderRadius: '20px', border: 'none', cursor: 'pointer' }}>
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;