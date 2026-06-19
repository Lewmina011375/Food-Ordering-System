import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { CreditCard, DollarSign, BadgeCheck, XCircle } from 'lucide-react';

const ManagePayments = () => {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await fetch('/api/payments', {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setPayments(data);
        }
      } catch (err) {
        console.error('Error fetching payments:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [user]);

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);

  return (
    <div className="admin-page section animate-fade-in">
      <div className="container">
        <div className="admin-header mb-5">
          <div>
            <span className="admin-badge"><CreditCard size={12} /> Payment Management</span>
            <h1>Payment Status</h1>
            <p className="text-muted">Track customer payment records and transaction outcomes</p>
          </div>

          <div className="admin-nav-tabs">
            <Link to="/admin" className="tab-btn">Dashboard</Link>
            <Link to="/admin/foods" className="tab-btn">Manage Foods</Link>
            <Link to="/admin/orders" className="tab-btn">Manage Orders</Link>
            <Link to="/admin/customers" className="tab-btn">Manage Customers</Link>
            <Link to="/admin/payments" className="tab-btn active">Manage Payments</Link>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
            <div className="spinner spinner-lg"></div>
          </div>
        ) : payments.length > 0 ? (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Payment ID</th>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Method</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment._id}>
                    <td className="monospace-cell">#{payment.paymentId}</td>
                    <td>#{payment.order?._id?.slice(-6).toUpperCase() || 'N/A'}</td>
                    <td>{payment.order?.user?.name || 'Unknown'}</td>
                    <td>{formatPrice(payment.amount)}</td>
                    <td>
                      {payment.status === 'success' ? (
                        <span className="badge badge-success"><BadgeCheck size={12} /> Success</span>
                      ) : (
                        <span className="badge badge-danger"><XCircle size={12} /> {payment.status}</span>
                      )}
                    </td>
                    <td>{payment.method || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state glass-card text-center">
            <h3>No Payment Records</h3>
            <p className="text-muted">No payment activity has been recorded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagePayments;
