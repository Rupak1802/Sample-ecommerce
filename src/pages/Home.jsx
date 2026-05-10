import React from 'react';
import ProductCard from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';
import heroFamily from '../assets/hero-family.png';
import { useStore } from '../context/StoreContext';

const Home = () => {
  const { products } = useStore();

  return (
    <div style={{ paddingTop: '8rem' }}>
      {/* Hero Section */}
      <section className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        gap: '4rem',
        marginBottom: '8rem'
      }}>
        <div className="animate-fade-in">
          <span style={{
            background: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '2rem',
            fontSize: '0.9rem',
            color: 'var(--primary)',
            fontWeight: '600',
            border: '1px solid rgba(0,0,0,0.05)',
            marginBottom: '2rem',
            display: 'inline-block',
            boxShadow: 'var(--shadow-sm)'
          }}>
            Summer Collection 2026
          </span>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '800',
            lineHeight: '1.1',
            marginBottom: '1.5rem',
            letterSpacing: '-2px',
            color: 'var(--text-main)'
          }}>
            Elevating Life for <span style={{
              background: 'linear-gradient(to right, var(--primary), var(--accent))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Your Family</span>
          </h1>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '1.2rem',
            marginBottom: '2.5rem',
            maxWidth: '540px'
          }}>
            Experience the joy of premium shopping with your loved ones. Our curated collection brings elegance to every home.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              Shop Now
            </button>
            <button className="glass" style={{
              padding: '1rem 2.5rem',
              fontSize: '1.1rem',
              color: 'var(--text-main)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              Our Story <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <div className="animate-fade-in animate-float" style={{ position: 'relative' }}>
          <img 
            src={heroFamily} 
            alt="Family shopping" 
            style={{ 
              width: '100%', 
              height: 'auto', 
              borderRadius: '24px',
              boxShadow: '20px 20px 60px rgba(0,0,0,0.05), -20px -20px 60px rgba(255,255,255,0.8)'
            }} 
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ marginBottom: '8rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Featured Collection</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Handpicked essentials for the modern lifestyle</p>
          </div>
          <button style={{ color: 'var(--primary)', background: 'transparent', fontWeight: '700', fontSize: '1rem' }}>
            Explore All Products
          </button>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '2.5rem'
        }}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories / Banner */}
      <section className="container" style={{ marginBottom: '8rem' }}>
        <div style={{
          padding: '5rem 4rem',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #4338ca, #6366f1)',
          borderRadius: '32px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(67, 56, 202, 0.2)'
        }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'white', fontWeight: '800' }}>Ready to elevate your life?</h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2.5rem', fontSize: '1.2rem' }}>Join 50,000+ happy families. Use code <strong style={{color: '#fbbf24'}}>FAMILY20</strong> for 20% off.</p>
            <button className="btn-primary" style={{ background: 'white', color: 'var(--primary)', padding: '1rem 3rem' }}>Claim Your Discount</button>
          </div>
          <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '80%', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(80px)' }}></div>
          <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '40%', height: '80%', background: 'rgba(0,0,0,0.1)', borderRadius: '50%', filter: 'blur(80px)' }}></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
