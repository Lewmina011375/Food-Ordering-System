import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ClipboardList, Clock, CheckCircle2, ChevronRight, HelpCircle, RefreshCw } from 'lucide-react';

const MyOrders = () => {
  const { user, showToast } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [retryLoading, setRetryLoading] = useState(null);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const res = await fetch('/api/orders/myorders', {
          headers: {
            'Authorization': `Bearer ${user.token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
        console.error('Error fetching user orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [user]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const handleRetryPayment = async (orderId) => {
    setRetryLoading(orderId);
    try {
      const configRes = await fetch(`/api/payments/config/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });

      const configData = await configRes.json();
      if (!configRes.ok) {
        throw new Error(configData.message || 'Failed to generate payment configurations');
      }

      configData.return_url = `${window.location.origin}/payment-success?order_id=${orderId}`;
      configData.cancel_url = `${window.location.origin}/payment-cancel?order_id=${orderId}`;

      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://sandbox.payhere.lk/pay/checkout';

      Object.entries(configData).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      showToast(error.message, 'error');
      setRetryLoading(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="badge badge-warning">Pending</span>;
      case 'preparing':
        return <span className="badge badge-primary">Preparing</span>;
      case 'dispatched':
        return <span className="badge badge-primary" style={{ backgroundColor: '#e0f2fe', color: '#0369a1' }}>Dispatched</span>;
      case 'delivered':
        return <span className="badge badge-success">Delivered</span>;
      case 'cancelled':
        return <span className="badge badge-danger">Cancelled</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  const getPaymentBadge = (status) => {
    switch (status) {
      case 'paid':
        return <span className="badge badge-success">Paid</span>;
      case 'unpaid':
        return <span className="badge badge-warning">Unpaid</span>;
      case 'failed':
        return <span className="badge badge-danger">Failed</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="orders-page section animate-fade-in">
      <div className="container">
        <h1 className="orders-page-title mb-5">Your Order History</h1>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
            <div className="spinner spinner-lg"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-orders-card glass-card text-center animate-slide-up">
            <ClipboardList size={48} className="text-muted mb-3" />
            <h3>No Orders Found</h3>
            <p className="text-muted">You haven't placed any orders yet. Head to our menu to place your first order!</p>
            <a href="/menu" className="btn btn-primary btn-sm">Browse Foods</a>
          </div>
        ) : (
          <div className="orders-list animate-fade-in">
            {orders.map((order) => (
              <div key={order._id} className="order-item-card glass-card mb-4">
                <div className="order-item-header">
                  <div className="order-meta-info">
                    <h4>Order #{order._id.substring(order._id.length - 8).toUpperCase()}</h4>
                    <span className="order-date"><Clock size={12} /> {new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                  </div>
                  <div className="order-status-badges">
                    <div className="badge-wrapper">
                      <span className="badge-title">Delivery Status</span>
                      {getStatusBadge(order.status)}
                    </div>
                    <div className="badge-wrapper">
                      <span className="badge-title">Payment Status</span>
                      {getPaymentBadge(order.paymentStatus)}
                    </div>
                  </div>
                </div>

                <div className="order-item-body">
                  <div className="order-items-summary">
                    {order.items.map((item) => (
                      <div key={item.food} className="food-summary-row">
                        <span>{item.name} <strong className="qty-tag">x{item.quantity}</strong></span>
                        <span>{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="order-summary-divider"></div>

                  <div className="order-item-footer">
                    <div className="order-total-price">
                      <span>Total Paid:</span>
                      <strong>{formatPrice(order.totalAmount)}</strong>
                    </div>

                    {order.paymentStatus === 'unpaid' && order.status !== 'cancelled' && (
                      <button
                        onClick={() => handleRetryPayment(order._id)}
                        className="btn btn-primary btn-sm btn-retry-pay"
                        disabled={retryLoading === order._id}
                      >
                        {retryLoading === order._id ? (
                          <div className="spinner"></div>
                        ) : (
                          <>
                            Complete Payment <RefreshCw size={14} />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .orders-page-title {
          font-size: 2.25rem;
          font-weight: 800;
        }
        
        .empty-orders-card {
          padding: 5rem 2rem;
          max-width: 500px;
          margin: 2rem auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .order-item-card {
          padding: 0;
          overflow: hidden;
        }
        .order-item-card:hover {
          transform: none; /* disable default translateY hover in cards */
        }
        .order-item-header {
          background-color: var(--bg-accent);
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }
        .order-meta-info h4 {
          font-size: 1.15rem;
          color: var(--secondary);
          margin-bottom: 0.25rem;
        }
        .order-date {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 500;
        }
        .order-status-badges {
          display: flex;
          gap: 2rem;
        }
        .badge-wrapper {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.25rem;
        }
        .badge-title {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        
        .order-item-body {
          padding: 2rem;
        }
        .order-items-summary {
          margin-bottom: 1.5rem;
        }
        .food-summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          margin-bottom: 0.5rem;
          color: var(--text-main);
        }
        .qty-tag {
          color: var(--primary);
        }
        .order-summary-divider {
          height: 1px;
          background-color: var(--border);
          margin-bottom: 1.5rem;
        }
        
        .order-item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }
        .order-total-price {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }
        .order-total-price span {
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .order-total-price strong {
          color: var(--primary);
          font-size: 1.25rem;
          font-weight: 800;
        }
        .btn-retry-pay {
          box-shadow: none;
        }

        @media (max-width: 768px) {
          .order-item-header {
            flex-direction: column;
            align-items: stretch;
            padding: 1.25rem;
            gap: 1.25rem;
          }
          .order-status-badges {
            justify-content: space-between;
            gap: 1rem;
          }
          .badge-wrapper {
            align-items: flex-start;
          }
          .order-item-body {
            padding: 1.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default MyOrders;
