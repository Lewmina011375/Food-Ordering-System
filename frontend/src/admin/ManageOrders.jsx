import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { CheckCircle, Truck, Package, Clock, Phone, MapPin, Mail, User } from 'lucide-react';

const ManageOrders = () => {
  const { user, showToast } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');

  const fetchOrdersList = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Error fetching admin orders list:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrdersList();
  }, [user]);

  const handleUpdateOrderStatus = async (orderId, status, paymentStatus) => {
    try {
      const body = {};
      if (status) body.status = status;
      if (paymentStatus) body.paymentStatus = paymentStatus;

      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update order status');
      }

      showToast(`Order status updated successfully!`, 'success');
      
      // Update local state instead of full reload for premium snappy UX
      setOrders(prevOrders =>
        prevOrders.map(order => (order._id === orderId ? { ...order, ...body } : order))
      );
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'preparing': return 'primary';
      case 'dispatched': return 'primary';
      case 'delivered': return 'success';
      case 'cancelled': return 'danger';
      default: return 'muted';
    }
  };

  const filteredOrders = filterStatus === 'All' 
    ? orders 
    : orders.filter(order => order.status === filterStatus.toLowerCase());

  const statuses = ['All', 'Pending', 'Preparing', 'Dispatched', 'Delivered', 'Cancelled'];

  return (
    <div className="admin-page section animate-fade-in">
      <div className="container">
        {/* Header */}
        <div className="admin-header mb-5">
          <div>
            <span className="admin-badge">Operations Manager</span>
            <h1>Manage System Orders</h1>
            <p className="text-muted">Monitor orders, process preparation phases, and verify home delivery status</p>
          </div>
          
          <div className="admin-nav-tabs">
            <Link to="/admin" className="tab-btn">Dashboard</Link>
            <Link to="/admin/foods" className="tab-btn">Manage Foods</Link>
            <Link to="/admin/orders" className="tab-btn active">Manage Orders</Link>
            <Link to="/admin/customers" className="tab-btn">Manage Customers</Link>
            <Link to="/admin/payments" className="tab-btn">Manage Payments</Link>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="order-filters-toolbar mb-4">
          <span className="filter-label">Filter by Delivery Status:</span>
          <div className="filter-buttons">
            {statuses.map(st => (
              <button 
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`filter-btn-pill ${filterStatus === st ? 'active' : ''}`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Listing */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
            <div className="spinner spinner-lg"></div>
          </div>
        ) : filteredOrders.length > 0 ? (
          <div className="admin-orders-list animate-fade-in">
            {filteredOrders.map((order) => (
              <div key={order._id} className="admin-order-card glass-card mb-4">
                
                {/* Top header strip */}
                <div className="card-top-strip">
                  <div className="meta-left">
                    <h3>Order #{order._id.substring(order._id.length - 8).toUpperCase()}</h3>
                    <span className="order-time">{new Date(order.createdAt).toLocaleString()}</span>
                  </div>
                  
                  <div className="status-dropdowns">
                    {/* Delivery Status */}
                    <div className="select-wrapper">
                      <label>Delivery Status</label>
                      <select 
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value, null)}
                        className={`status-select ${getStatusColor(order.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="preparing">Preparing</option>
                        <option value="dispatched">Dispatched</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    {/* Payment Status */}
                    <div className="select-wrapper">
                      <label>Payment Status</label>
                      <select 
                        value={order.paymentStatus}
                        onChange={(e) => handleUpdateOrderStatus(order._id, null, e.target.value)}
                        className={`status-select ${order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'unpaid' ? 'warning' : 'danger'}`}
                      >
                        <option value="unpaid">Unpaid</option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Card body content split in columns */}
                <div className="card-content-grid">
                  {/* Left Column: Customer details */}
                  <div className="details-col customer-info">
                    <h4>Customer Details</h4>
                    <p><User size={14} /> {order.user ? order.user.name : 'Deleted Account'}</p>
                    <p><Mail size={14} /> {order.user ? order.user.email : 'N/A'}</p>
                    <p><Phone size={14} /> {order.deliveryAddress.phone}</p>
                    <p><MapPin size={14} /> {order.deliveryAddress.address}, {order.deliveryAddress.city}</p>
                  </div>

                  {/* Middle Column: Items details */}
                  <div className="details-col order-items">
                    <h4>Items Ordered</h4>
                    <div className="items-list-summary">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="item-summary-line">
                          <span>{item.name} <strong className="qty">x{item.quantity}</strong></span>
                          <span>{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Calculations */}
                  <div className="details-col order-bill text-right">
                    <h4>Billing Details</h4>
                    <div className="bill-row">
                      <span>Subtotal:</span>
                      <span>{formatPrice(order.totalAmount - (order.totalAmount > 2500 ? 0 : 250))}</span>
                    </div>
                    <div className="bill-row">
                      <span>Delivery Fee:</span>
                      <span>{order.totalAmount > 2500 ? 'FREE' : formatPrice(250)}</span>
                    </div>
                    <div className="bill-row grand-total">
                      <span>Grand Total:</span>
                      <strong>{formatPrice(order.totalAmount)}</strong>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="no-orders-placeholder text-center glass-card">
            <h3>No Orders Available</h3>
            <p className="text-muted">There are currently no orders registered matching status "{filterStatus}".</p>
          </div>
        )}
      </div>

      <style>{`
        .order-filters-toolbar {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background-color: var(--bg-card);
          padding: 1rem 1.5rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          overflow-x: auto;
        }
        .filter-label {
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--secondary);
          flex-shrink: 0;
        }
        .filter-buttons {
          display: flex;
          gap: 0.5rem;
        }
        .filter-btn-pill {
          background: none;
          border: 1px solid var(--border);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
        }
        .filter-btn-pill:hover {
          color: var(--secondary);
          border-color: var(--secondary);
        }
        .filter-btn-pill.active {
          background-color: var(--secondary);
          color: var(--text-light);
          border-color: var(--secondary);
        }

        /* Order Cards */
        .admin-order-card {
          padding: 0;
          overflow: hidden;
        }
        .admin-order-card:hover {
          transform: none;
        }
        .card-top-strip {
          background-color: var(--bg-accent);
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }
        .meta-left h3 {
          font-size: 1.1rem;
          color: var(--secondary);
          margin-bottom: 0.15rem;
        }
        .order-time {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .status-dropdowns {
          display: flex;
          gap: 1.5rem;
        }
        .select-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .select-wrapper label {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .status-select {
          padding: 0.4rem 2rem 0.4rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid var(--border);
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%231e293b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2.5' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
          background-size: 1rem;
          transition: var(--transition);
        }
        
        .status-select.warning { background-color: var(--warning-light); color: var(--warning); border-color: rgba(245, 158, 11, 0.2); }
        .status-select.primary { background-color: var(--primary-light); color: var(--primary); border-color: rgba(255, 107, 74, 0.2); }
        .status-select.success { background-color: var(--success-light); color: var(--success); border-color: rgba(34, 197, 94, 0.2); }
        .status-select.danger { background-color: var(--danger-light); color: var(--danger); border-color: rgba(239, 68, 68, 0.2); }
        
        /* Card Grid Content */
        .card-content-grid {
          padding: 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 2rem;
        }
        .details-col h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--secondary);
          margin-bottom: 1rem;
          text-transform: uppercase;
          font-family: 'Outfit', sans-serif;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
          padding-bottom: 0.5rem;
        }
        .customer-info p {
          font-size: 0.85rem;
          color: var(--text-main);
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .items-list-summary {
          max-height: 150px;
          overflow-y: auto;
        }
        .item-summary-line {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-main);
          margin-bottom: 0.4rem;
        }
        .item-summary-line .qty {
          color: var(--primary);
        }
        
        .order-bill {
          display: flex;
          flex-direction: column;
        }
        .bill-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
          color: var(--text-muted);
        }
        .bill-row.grand-total {
          margin-top: auto;
          font-size: 1rem;
          font-weight: 700;
          color: var(--secondary);
          border-top: 1px solid var(--border);
          padding-top: 0.75rem;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
        }
        .bill-row.grand-total strong {
          color: var(--primary);
          font-size: 1.25rem;
          font-weight: 800;
        }
        
        .no-orders-placeholder {
          padding: 4rem 2rem;
        }
        .text-right {
          text-align: right;
        }

        @media (max-width: 992px) {
          .card-content-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .bill-row.grand-total {
            margin-top: 1rem;
          }
        }
        @media (max-width: 768px) {
          .card-top-strip {
            flex-direction: column;
            align-items: stretch;
            padding: 1.25rem;
            gap: 1.25rem;
          }
          .status-dropdowns {
            justify-content: space-between;
            gap: 0.75rem;
          }
          .card-content-grid {
            padding: 1.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ManageOrders;
