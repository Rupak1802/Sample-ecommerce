import React from 'react';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const { cartCount } = useStore();

  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1200px',
      zIndex: 1000,
      padding: '0.75rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-1px' }}>
          SAMPLE<span style={{ color: 'var(--primary)' }}>STORE</span>
        </h1>
      </Link>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
        <Link to="/orders" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Orders</Link>
        <Link to="/contact" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Contact</Link>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Search size={20} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
        <Link to="/login" style={{ color: 'var(--text-main)' }}>
          <User size={20} style={{ cursor: 'pointer' }} />
        </Link>
        <Link to="/cart" style={{ position: 'relative', color: 'var(--text-main)' }}>
          <ShoppingCart size={20} style={{ cursor: 'pointer' }} />
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: 'var(--accent)',
              color: 'white',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              fontSize: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold'
            }}>{cartCount}</span>
          )}
        </Link>
        <Menu size={24} className="mobile-only" style={{ display: 'none', cursor: 'pointer' }} />
      </div>
    </nav>
  );
};

export default Navbar;
