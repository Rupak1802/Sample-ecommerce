import React from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '10rem', textAlign: 'center', minHeight: '70vh' }}>
        <ShoppingBag size={64} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '8rem', minHeight: '80vh', paddingBottom: '4rem' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '3rem', color: 'var(--text-main)' }}>Your Shopping Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem' }}>
        {/* Items List */}
        <div>
          {cart.map((item) => (
            <div key={item.id} className="card" style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1.5rem',
              marginBottom: '1.5rem',
              gap: '1.5rem',
              background: 'white'
            }}>
              <div style={{
                width: '120px',
                height: '120px',
                background: '#f8fafc',
                borderRadius: '12px',
                overflow: 'hidden'
              }}>
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.25rem' }}>{item.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{item.category}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '1rem' }}>
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{ background: 'none', color: 'var(--text-main)', display: 'flex' }}
                    >
                      <Minus size={16} />
                    </button>
                    <span style={{ fontWeight: '600', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      style={{ background: 'none', color: 'var(--text-main)', display: 'flex' }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <span style={{ fontWeight: '700', fontSize: '1.2rem' }}>${item.price * item.quantity}</span>
                </div>
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: '#fef2f2',
                  color: '#ef4444',
                  padding: '0.75rem',
                  borderRadius: '12px'
                }}
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div style={{ position: 'sticky', top: '8rem', height: 'fit-content' }}>
          <div className="card" style={{ background: 'white', padding: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Order Summary</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span style={{ fontWeight: '600' }}>${cartTotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                <span style={{ fontWeight: '600', color: '#10b981' }}>Free</span>
              </div>
              <div style={{ height: '1px', background: '#e2e8f0', margin: '0.5rem 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem' }}>
                <span style={{ fontWeight: '700' }}>Total</span>
                <span style={{ fontWeight: '800', color: 'var(--primary)' }}>${cartTotal}</span>
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              Checkout <ArrowRight size={18} />
            </button>

            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1.5rem' }}>
              Secure checkout powered by Stripe. All transactions are encrypted.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
