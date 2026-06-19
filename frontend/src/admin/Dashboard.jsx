import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DollarSign, ClipboardList, Utensils, Users, ArrowRight, ShieldCheck } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const res = await fetch('/api/admin/stats', {
          headers: {
            'Authorization': `Bearer ${user.token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error('Error fetching admin stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardStats();
  }, [user]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className="admin-page section animate-fade-in">
      <div className="container">
        {/* Admin Header */}
        <div className="admin-header mb-4">
          <div>
            <span className="admin-badge"><ShieldCheck size={12} /> Administrator</span>
            <h1>Admin Control Panel</h1>
            <p className="text-muted">Monitor ordering trends, catalog menus, and payments status</p>
          </div>
          
          {/* Sub Navigation Tabs */}
          <div className="admin-nav-tabs">
            <Link to="/admin" className="tab-btn active" onClick={(e) => console.log('Dashboard clicked')}>Dashboard</Link>
            <Link to="/admin/foods" className="tab-btn" onClick={(e) => console.log('Manage Foods clicked')}>Manage Foods</Link>
            <Link to="/admin/orders" className="tab-btn" onClick={(e) => console.log('Manage Orders clicked')}>Manage Orders</Link>
            <Link to="/admin/customers" className="tab-btn" onClick={(e) => console.log('Manage Customers clicked')}>Manage Customers</Link>
            <Link to="/admin/payments" className="tab-btn" onClick={(e) => console.log('Manage Payments clicked')}>Manage Payments</Link>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
            <div className="spinner spinner-lg"></div>
          </div>
        ) : stats ? (
          <div className="admin-dashboard-content animate-fade-in">
            {/* Stats Cards */}
            <div className="grid-4 mb-5">
              <div className="stats-card glass-card">
                <div className="stats-icon revenue"><DollarSign size={20} /></div>
                <div className="stats-data">
                  <span className="stats-label">Total Revenue</span>
                  <h3>{formatPrice(stats.totalRevenue)}</h3>
                </div>
              </div>
              <div className="stats-card glass-card">
                <div className="stats-icon orders"><ClipboardList size={20} /></div>
                <div className="stats-data">
                  <span className="stats-label">Total Orders</span>
                  <h3>{stats.totalOrders}</h3>
                </div>
              </div>
              <div className="stats-card glass-card">
                <div className="stats-icon foods"><Utensils size={20} /></div>
                <div className="stats-data">
                  <span className="stats-label">Active Foods</span>
                  <h3>{stats.totalFoods}</h3>
                </div>
              </div>
              <div className="stats-card glass-card">
                <div className="stats-icon customers"><Users size={20} /></div>
                <div className="stats-data">
                  <span className="stats-label">Total Customers</span>
                  <h3>{stats.totalCustomers}</h3>
                </div>
              </div>
            </div>

            {/* Dashboard Columns */}
            <div className="dashboard-columns-grid">
              {/* Left Column: Recent Orders */}
              <div className="dashboard-column glass-card">
                <div className="column-header">
                  <h3>Recent Orders</h3>
                  <Link to="/admin/orders" className="view-all-link">View All <ArrowRight size={14} /></Link>
                </div>
                {stats.recentOrders && stats.recentOrders.length > 0 ? (
                  <div className="table-container">
                    <table className="custom-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.recentOrders.map((order) => (
                          <tr key={order._id}>
                            <td className="monospace-cell">#{order._id.substring(order._id.length - 6).toUpperCase()}</td>
                            <td>{order.user ? order.user.name : 'Unknown User'}</td>
                            <td>{formatPrice(order.totalAmount)}</td>
                            <td>
                              <span className={`badge badge-${order.status === 'delivered' ? 'success' : order.status === 'pending' ? 'warning' : 'primary'}`}>
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="no-data-text">No recent orders registered.</p>
                )}
              </div>

              {/* Right Column: Recent Payments */}
              <div className="dashboard-column glass-card">
                <div className="column-header">
                  <h3>Recent Payments</h3>
                  <Link to="/admin/payments" className="view-all-link">View All <ArrowRight size={14} /></Link>
                </div>
                {stats.recentPayments && stats.recentPayments.length > 0 ? (
                  <div className="table-container">
                    <table className="custom-table">
                      <thead>
                        <tr>
                          <th>Payment ID</th>
                          <th>Amount</th>
                          <th>Method</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.recentPayments.map((payment) => (
                          <tr key={payment._id}>
                            <td className="monospace-cell">#{payment.paymentId.substring(payment.paymentId.length - 8).toUpperCase()}</td>
                            <td>{formatPrice(payment.amount)}</td>
                            <td>{payment.method || 'VISA'}</td>
                            <td>
                              <span className={`badge badge-${payment.status === 'success' ? 'success' : 'danger'}`}>
                                {payment.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="no-data-text">No recent payments processed.</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-muted">Failed to retrieve administration analytics data.</p>
        )}
      </div>

      <style>{`
        .admin-header {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1.5rem;
        }
        .admin-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background-color: var(--secondary);
          color: var(--text-light);
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.5rem;
        }
        .admin-nav-tabs {
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .admin-nav-tabs::-webkit-scrollbar {
          display: none;
        }
        .tab-btn {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-muted);
          transition: var(--transition);
          white-space: nowrap;
        }
        .tab-btn:hover {
          color: var(--secondary);
          border-color: var(--secondary);
        }
        .tab-btn.active {
          background-color: var(--secondary);
          color: var(--text-light);
          border-color: var(--secondary);
        }

        /* Stats Cards */
        .stats-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.5rem;
        }
        .stats-card:hover {
          transform: translateY(-4px);
        }
        .stats-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stats-icon.revenue { background-color: var(--success-light); color: var(--success); }
        .stats-icon.orders { background-color: var(--primary-light); color: var(--primary); }
        .stats-icon.foods { background-color: #f3e8ff; color: #a855f7; }
        .stats-icon.customers { background-color: #e0f2fe; color: #0284c7; }
        
        .stats-data {
          display: flex;
          flex-direction: column;
        }
        .stats-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .stats-data h3 {
          font-size: 1.4rem;
          color: var(--secondary);
          margin-top: 0.15rem;
        }

        /* Columns Grid */
        .dashboard-columns-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2.5rem;
        }
        .dashboard-column {
          padding: 2rem;
        }
        .dashboard-column:hover {
          transform: none;
        }
        .column-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .view-all-link {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--primary);
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: var(--transition);
        }
        .view-all-link:hover {
          color: var(--primary-hover);
          text-decoration: underline;
        }
        .monospace-cell {
          font-family: monospace;
          font-weight: 700;
          font-size: 0.85rem;
        }
        .no-data-text {
          color: var(--text-muted);
          font-size: 0.9rem;
          text-align: center;
          padding: 2rem 0;
        }

        @media (max-width: 1024px) {
          .dashboard-columns-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
