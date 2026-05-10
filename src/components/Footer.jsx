import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '4rem 2rem',
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      borderTop: '1px solid var(--glass-border)',
      marginTop: '4rem'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '3rem'
      }}>
        <div>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>SAMPLE STORE</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Elevating your lifestyle with curated premium collections since 2024.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: '1.25rem' }}>Shop</h4>
          <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>New Arrivals</li>
            <li style={{ marginBottom: '0.5rem' }}>Best Sellers</li>
            <li style={{ marginBottom: '0.5rem' }}>Collections</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '1.25rem' }}>Support</h4>
          <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>Shipping Info</li>
            <li style={{ marginBottom: '0.5rem' }}>Returns</li>
            <li style={{ marginBottom: '0.5rem' }}>FAQ</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '1.25rem' }}>Contact</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            support@sampleStore.com<br />
            +1 (555) 000-0000
          </p>
        </div>
      </div>
      <div className="container" style={{
        marginTop: '4rem',
        paddingTop: '2rem',
        borderTop: '1px solid var(--glass-border)',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.8rem'
      }}>
        © 2026 Sample Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
