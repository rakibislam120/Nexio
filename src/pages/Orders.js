// src/pages/Orders.js
import React from 'react';
import { mockOrders } from '../data/mockData';

const Orders = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '30px auto', padding: '20px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '30px' }}>Your Orders</h1>

      {mockOrders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px', background: 'white', border: '1px solid #ddd', borderRadius: '10px' }}>
          <h2>You haven't placed any orders yet</h2>
          <a href="/products" style={{ color: '#0066c0', fontSize: '18px' }}>Start Shopping</a>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}> 
          <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '10px', overflow: 'hidden' }}>
            <thead>
              <tr style={{ background: '#f0f0f0' }}>
                <th style={{ padding: '15px', textAlign: 'left' }}>Order ID</th>
                <th style={{ padding: '15px', textAlign: 'left' }}>Date</th>
                <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '15px', textAlign: 'left' }}>Total</th>
                <th style={{ padding: '15px', textAlign: 'left' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '15px' }}>{order.id}</td>
                  <td style={{ padding: '15px' }}>{order.date}</td>
                  <td style={{ padding: '15px' }}>
                    <span style={{ background: '#e7f4ea', color: '#0b7d2f', padding: '5px 12px', borderRadius: '20px', fontSize: '14px' }}>
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: '15px' }}>৳{order.total}</td>
                  <td style={{ padding: '15px' }}>
                    <button style={{ background: '#0066c0', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Additional Section: Order Stats */}
      <div style={{ marginTop: '40px', background: 'white', padding: '25px', borderRadius: '10px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '15px' }}>Order Statistics</h2>
        <p>Total Orders: {mockOrders.length}</p>
        <p>Delivered: {mockOrders.filter(o => o.status === 'Delivered').length}</p>
      </div>
    </div>
  );
};

export default Orders;