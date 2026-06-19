import React, { useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { XCircle, RefreshCw, ArrowLeft, AlertTriangle } from 'lucide-react';

const PaymentCancel = () => {
  const [searchParams] = useSearchParams();
  const { user, showToast } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const orderId = searchParams.get('order_id');

  const handleRetryPayment = async () => {
    if (!orderId) {
      navigate('/menu');
      return;
    }

    setLoading(true);

    try {
      // Fetch PayHere configuration and MD5 hash for the existing order
      const configRes = await fetch(`/api/payments/config/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });

      const configData = await configRes.json();
      if (!configRes.ok) {
        throw new Error(configData.message || 'Failed to generate payment configurations');
      }

      // Override return & cancel url
      configData.return_url = `${window.location.origin}/payment-success?order_id=${orderId}`;
      configData.cancel_url = `${window.location.origin}/payment-cancel?order_id=${orderId}`;

      // Create and submit hidden form to PayHere Sandbox checkout page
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
      setLoading(false);
    }
  };

  return (
    <div className="cancel-page section animate-fade-in">
      <div className="container cancel-flex">
        <div className="glass-card cancel-card animate-slide-up">
          <div className="cancel-icon-wrapper">
            <XCircle size={64} className="cancel-tick-icon" />
          </div>

          <h2 className="cancel-title">Payment Cancelled</h2>
          <p className="cancel-subtitle">Your transaction has been cancelled. No funds were debited from your test card.</p>

          <div className="cancel-message-box">
            <AlertTriangle size={18} className="warning-icon" />
            <span>You can retry the checkout process using Sandbox test cards or make changes to your delivery address.</span>
          </div>

          <div className="cancel-actions">
            {orderId && (
              <button onClick={handleRetryPayment} className="btn btn-primary" disabled={loading}>
                {loading ? <div className="spinner"></div> : (
                  <>
                    Retry Checkout <RefreshCw size={16} />
                  </>
                )}
              </button>
            )}
            <Link to="/menu" className="btn btn-ghost">
              <ArrowLeft size={16} /> Browse Food Menu
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .cancel-flex {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .cancel-card {
          width: 100%;
          max-width: 600px;
          padding: 3rem 2rem;
          text-align: center;
          border-top: 5px solid var(--danger) !important;
        }
        .cancel-icon-wrapper {
          color: var(--danger);
          margin-bottom: 1.5rem;
          display: inline-block;
          animation: float 4s ease-in-out infinite;
        }
        .cancel-tick-icon {
          filter: drop-shadow(0 4px 10px rgba(239, 68, 68, 0.3));
        }
        .cancel-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--secondary);
          margin-bottom: 0.5rem;
        }
        .cancel-subtitle {
          color: var(--text-muted);
          font-size: 0.95rem;
          max-width: 450px;
          margin: 0 auto 1.5rem auto;
        }

        .cancel-message-box {
          background-color: var(--danger-light);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: var(--radius-sm);
          padding: 1rem;
          text-align: left;
          margin-bottom: 2rem;
          display: flex;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: hsl(0, 75%, 35%);
          align-items: center;
        }
        .warning-icon {
          color: var(--danger);
          flex-shrink: 0;
        }

        .cancel-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        @media (max-width: 600px) {
          .cancel-actions {
            flex-direction: column;
            gap: 1rem;
          }
          .cancel-actions .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default PaymentCancel;
