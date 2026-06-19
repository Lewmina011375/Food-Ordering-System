import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, ArrowRight, ClipboardList, MapPin } from 'lucide-react';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const orderId = searchParams.get('order_id');

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!orderId) return;
      try {
        const res = await fetch(`/api/orders/${orderId}`, {
          headers: {
            'Authorization': `Bearer ${user.token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        }
      } catch (err) {
        console.error('Error fetching order details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrderDetails();
  }, [orderId, user]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className="success-page section animate-fade-in">
      <div className="container success-flex">
        <div className="glass-card success-card animate-slide-up">
          {/* Animated tick circle */}
          <div className="success-icon-wrapper">
            <CheckCircle size={64} className="success-tick-icon" />
          </div>

          <h2 className="success-title">Order Placed Successfully!</h2>
          <p className="success-subtitle">Thank you for your order. Your payment was verified via PayHere Sandbox.</p>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
              <div className="spinner"></div>
            </div>
          ) : order ? (
            <div className="order-details-box animate-fade-in">
              <div className="order-meta">
                <span className="order-id-tag">Order ID: #{order._id.substring(order._id.length - 8).toUpperCase()}</span>
                <span className="order-status-badge badge badge-success">{order.status}</span>
              </div>
              
              <div className="items-summary">
                {order.items.map((item) => (
                  <div key={item.food} className="item-row">
                    <span>{item.name} <strong className="qty-tag">x{item.quantity}</strong></span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                
                <div className="items-summary-divider"></div>
                
                <div className="item-row total-row">
                  <span>Amount Paid</span>
                  <span className="total-amount">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>

              <div className="delivery-summary">
                <h4><MapPin size={16} /> Delivery Address</h4>
                <p>{order.deliveryAddress.address}, {order.deliveryAddress.city}</p>
                <p>Contact: {order.deliveryAddress.phone}</p>
              </div>
            </div>
          ) : (
            <p className="text-center text-muted">Could not retrieve order details.</p>
          )}

          <div className="success-actions">
            <Link to="/orders" className="btn btn-primary">
              Track My Orders <ClipboardList size={18} />
            </Link>
            <Link to="/menu" className="btn btn-ghost">
              Order Something Else <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .success-flex {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .success-card {
          width: 100%;
          max-width: 600px;
          padding: 3rem 2rem;
          text-align: center;
          border-top: 5px solid var(--success) !important;
        }
        .success-icon-wrapper {
          color: var(--success);
          margin-bottom: 1.5rem;
          display: inline-block;
          animation: float 4s ease-in-out infinite;
        }
        .success-tick-icon {
          filter: drop-shadow(0 4px 10px rgba(34, 197, 94, 0.3));
        }
        .success-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--secondary);
          margin-bottom: 0.5rem;
        }
        .success-subtitle {
          color: var(--text-muted);
          font-size: 0.95rem;
          max-width: 450px;
          margin: 0 auto 2rem auto;
        }

        /* Order Details Box */
        .order-details-box {
          background-color: var(--bg-main);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          text-align: left;
          margin-bottom: 2rem;
        }
        .order-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }
        .order-id-tag {
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--secondary);
          font-family: monospace;
        }
        
        .items-summary {
          margin-bottom: 1.5rem;
        }
        .item-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-main);
          margin-bottom: 0.5rem;
        }
        .qty-tag {
          color: var(--primary);
          margin-left: 0.25rem;
        }
        .items-summary-divider {
          height: 1px;
          background-color: var(--border);
          margin: 0.75rem 0;
        }
        .total-row {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0;
        }
        .total-amount {
          color: var(--primary);
          font-weight: 800;
        }

        .delivery-summary h4 {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--secondary);
        }
        .delivery-summary p {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .success-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        @media (max-width: 600px) {
          .success-actions {
            flex-direction: column;
            gap: 1rem;
          }
          .success-actions .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default PaymentSuccess;
