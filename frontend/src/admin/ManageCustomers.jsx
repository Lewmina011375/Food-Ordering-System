import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Users, Mail, Calendar, ShieldCheck } from 'lucide-react';

const ManageCustomers = () => {
  const { user } = useAuth();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await fetch('/api/admin/customers', {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setCustomers(data);
        }
      } catch (err) {
        console.error('Error fetching customers:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, [user]);

  return (
    <div className="admin-page section animate-fade-in">
      <div className="container">
        <div className="admin-header mb-5">
          <div>
            <span className="admin-badge"><Users size={12} /> Customer Management</span>
            <h1>Customer Details</h1>
            <p className="text-muted">Review registered customer accounts and contact details</p>
          </div>

          <div className="admin-nav-tabs">
            <Link to="/admin" className="tab-btn">Dashboard</Link>
            <Link to="/admin/foods" className="tab-btn">Manage Foods</Link>
            <Link to="/admin/orders" className="tab-btn">Manage Orders</Link>
            <Link to="/admin/customers" className="tab-btn active">Manage Customers</Link>
            <Link to="/admin/payments" className="tab-btn">Manage Payments</Link>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
            <div className="spinner spinner-lg"></div>
          </div>
        ) : customers.length > 0 ? (
          <div className="customers-grid">
            {customers.map((customer) => (
              <div key={customer._id} className="customer-card glass-card">
                <div className="customer-avatar">
                  {customer.name.charAt(0).toUpperCase()}
                </div>
                <div className="customer-info">
                  <h3>{customer.name}</h3>
                  <p><Mail size={14} /> {customer.email}</p>
                  <p><Calendar size={14} /> Joined {new Date(customer.createdAt).toLocaleDateString()}</p>
                  <p><ShieldCheck size={14} /> Role: {customer.role}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state glass-card text-center">
            <h3>No Customers Found</h3>
            <p className="text-muted">There are no customer accounts registered yet.</p>
          </div>
        )}
      </div>

      <style>{`
        .customers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .customer-card {
          padding: 1.5rem;
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .customer-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          font-weight: 700;
          flex-shrink: 0;
        }
        .customer-info h3 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }
        .customer-info p {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 0.35rem;
        }
        .empty-state {
          padding: 4rem 2rem;
        }
      `}</style>
    </div>
  );
};

export default ManageCustomers;
