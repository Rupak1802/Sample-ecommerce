import React from 'react';
import { Package, ChevronRight, Clock, CheckCircle, Truck } from 'lucide-react';

const orders = [
  {
    id: "ORD-7721",
    date: "May 10, 2024",
    total: 458,
    status: "Delivered",
    items: [
      { name: "Premium Leather Watch", quantity: 1, price: 299 },
      { name: "Minimalist Wireless Buds", quantity: 1, price: 159 }
    ]
  },
  {
    id: "ORD-8902",
    date: "May 08, 2024",
    total: 120,
    status: "In Transit",
    items: [
      { name: "Signature Fragrance", quantity: 1, price: 120 }
    ]
  },
  {
    id: "ORD-9012",
    date: "May 05, 2024",
    total: 210,
    status: "Processing",
    items: [
      { name: "Titanium Frame Glasses", quantity: 1, price: 210 }
    ]
  }
];

const StatusBadge = ({ status }) => {
  const styles = {
    "Delivered": { bg: "#f0fdf4", color: "#16a34a", icon: <CheckCircle size={14} /> },
    "In Transit": { bg: "#eff6ff", color: "#2563eb", icon: <Truck size={14} /> },
    "Processing": { bg: "#fffbeb", color: "#d97706", icon: <Clock size={14} /> }
  };
  
  const current = styles[status] || styles["Processing"];
  
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '0.25rem 0.75rem',
      background: current.bg,
      color: current.color,
      borderRadius: '2rem',
      fontSize: '0.875rem',
      fontWeight: '600'
    }}>
      {current.icon} {status}
    </div>
  );
};

const Orders = () => {
  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem', minHeight: '80vh' }}>
      <div style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>Order History</h1>
        <p style={{ color: 'var(--text-muted)' }}>Track and manage your recent orders</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {orders.map((order) => (
          <div key={order.id} className="card" style={{ background: 'white', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '16px' }}>
                  <Package size={32} style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Order #{order.id}</h3>
                    <StatusBadge status={order.status} />
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Placed on {order.date}</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Total Amount</p>
                <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>${order.total}</p>
              </div>
            </div>

            <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem' }}>Items in this order</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span style={{ fontWeight: '600' }}>{item.quantity}x</span>
                      <span style={{ color: 'var(--text-muted)' }}>{item.name}</span>
                    </div>
                    <span style={{ fontWeight: '600' }}>${item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem', gap: '1rem' }}>
              <button style={{ padding: '0.75rem 1.5rem', background: '#f1f5f9', fontWeight: '600', color: 'var(--text-main)' }}>
                Order Details
              </button>
              <button className="btn-primary" style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Track Package <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
