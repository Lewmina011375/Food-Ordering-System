import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { MapPin, Phone, CreditCard, ChevronLeft, ShieldAlert, Sparkles } from 'lucide-react';

const Checkout = () => {
  const { cartItems, totalAmount, clearCart } = useCart();
  const { user, showToast } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulatorLoading, setSimulatorLoading] = useState(false);

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const deliveryFee = totalAmount > 2500 ? 0 : 250;
  const grandTotal = totalAmount + deliveryFee;

  // Real PayHere Sandbox Hashing and POST form submission
  const handlePlaceOrderPayHere = async (e) => {
    e.preventDefault();
    if (!address || !city || !phone) {
      showToast('Please fill in all delivery details.', 'error');
      return;
    }

    setLoading(true);

    try {
      // 1. Create order on backend
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          items: cartItems.map(item => ({
            food: item.food,
            quantity: item.quantity,
          })),
          deliveryAddress: { address, city, phone },
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.message || 'Failed to place order');
      }

      const orderId = orderData._id;

      // 2. Fetch PayHere configuration and MD5 hash
      const configRes = await fetch(`/api/payments/config/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });

      const configData = await configRes.json();
      if (!configRes.ok) {
        throw new Error(configData.message || 'Failed to generate payment configurations');
      }

      // Override return & cancel URL to match the actual client host dynamically
      const paymentData = {
        ...configData,
        return_url: `${window.location.origin}/payment-success?order_id=${orderId}`,
        cancel_url: `${window.location.origin}/payment-cancel?order_id=${orderId}`,
      };

      // Use PayHere SDK when available, otherwise fallback to legacy hidden form submission.
      if (window.payhere && typeof window.payhere.startPayment === 'function') {
        window.payhere.onCompleted = function onCompleted() {
          navigate(`/payment-success?order_id=${orderId}`);
        };
        window.payhere.onDismissed = function onDismissed() {
          navigate(`/payment-cancel?order_id=${orderId}`);
        };
        window.payhere.onError = function onError() {
          showToast('Payment could not be completed. Please try again.', 'error');
        };

        window.payhere.startPayment(paymentData);
      } else {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = 'https://sandbox.payhere.lk/pay/checkout';

        Object.entries(paymentData).forEach(([key, value]) => {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = value;
          form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
      }
      
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Local simulator helper for development on localhost
  const handleSimulateLocalPayment = async (e) => {
    e.preventDefault();
    if (!address || !city || !phone) {
      showToast('Please fill in all delivery details.', 'error');
      return;
    }

    setSimulatorLoading(true);

    try {
      // 1. Create order
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          items: cartItems.map(item => ({
            food: item.food,
            quantity: item.quantity,
          })),
          deliveryAddress: { address, city, phone },
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.message || 'Failed to place order');
      }

      const orderId = orderData._id;

      // 2. Trigger webhook notification simulation locally
      const simulateRes = await fetch(`/api/payments/simulate-success/${orderId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });

      const simulateData = await simulateRes.json();
      if (!simulateRes.ok) {
        throw new Error(simulateData.message || 'Simulated payment notification failed');
      }

      // 3. Clear shopping cart locally
      clearCart();

      showToast('Payment Simulation successful! Redirecting...', 'success');
      
      // 4. Navigate directly to success view
      setTimeout(() => {
        navigate(`/payment-success?order_id=${orderId}`);
      }, 1500);

    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setSimulatorLoading(false);
    }
  };

  return (
    <div className="checkout-page section animate-fade-in">
      <div className="container">
        <Link to="/cart" className="back-cart-btn mb-4">
          <ChevronLeft size={16} /> Back to Cart
        </Link>
        
        <h1 className="checkout-page-title mb-4">Delivery & Checkout</h1>

        <div className="checkout-layout-grid">
          {/* Form Side */}
          <div className="checkout-form-container glass-card">
            <h3>Delivery Information</h3>
            <form className="delivery-form">
              <div className="form-group">
                <label className="form-label">Delivery Address</label>
                <div className="input-with-icon">
                  <MapPin size={18} className="input-icon" />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="No. 123, Galle Road"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">City</label>
                <div className="input-with-icon">
                  <MapPin size={18} className="input-icon" />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Colombo 03"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone Number</label>
                <div className="input-with-icon">
                  <Phone size={18} className="input-icon" />
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="0771234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="payment-options-box">
                <h4>Payment Options</h4>
                
                {/* PayHere Sandbox Button */}
                <button
                  type="button"
                  onClick={handlePlaceOrderPayHere}
                  className="btn btn-primary w-full btn-payhere mb-3"
                  disabled={loading || simulatorLoading}
                >
                  {loading ? (
                    <div className="spinner"></div>
                  ) : (
                    <>
                      <CreditCard size={18} /> Pay with PayHere Sandbox
                    </>
                  )}
                </button>

                {/* Local Payment Simulator Button */}
                <div className="simulator-card">
                  <div className="simulator-header">
                    <Sparkles size={16} className="simulator-icon" />
                    <h5>Local Testing Simulator</h5>
                  </div>
                  <p>Trigger the server-side callback to simulate transaction success instantly on localhost.</p>
                  <button
                    type="button"
                    onClick={handleSimulateLocalPayment}
                    className="btn btn-secondary w-full btn-simulator"
                    disabled={loading || simulatorLoading}
                  >
                    {simulatorLoading ? (
                      <div className="spinner"></div>
                    ) : (
                      'Simulate Payment Success'
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Cart Summary Side */}
          <div className="checkout-summary-container glass-card">
            <h3>Your Order</h3>
            <div className="summary-items-list mb-4">
              {cartItems.map((item) => (
                <div key={item.food} className="summary-item-row">
                  <div className="item-name-qty">
                    <span className="summary-item-qty">{item.quantity}x</span>
                    <span className="summary-item-name">{item.name}</span>
                  </div>
                  <span className="summary-item-total">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="summary-divider mb-3"></div>

            <div className="checkout-summary-row mb-2">
              <span className="label">Subtotal</span>
              <span className="val">{formatPrice(totalAmount)}</span>
            </div>

            <div className="checkout-summary-row mb-3">
              <span className="label">Delivery Fee</span>
              <span className="val">
                {deliveryFee === 0 ? <span className="free-delivery">FREE</span> : formatPrice(deliveryFee)}
              </span>
            </div>

            <div className="summary-divider mb-3"></div>

            <div className="checkout-summary-row grand-total-row">
              <span className="label">Total Amount</span>
              <span className="val">{formatPrice(grandTotal)}</span>
            </div>

            <div className="checkout-security-banner">
              <ShieldAlert size={14} />
              <span>Payments are processed securely via PayHere Sandbox test gates.</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .checkout-page-title {
          font-size: 2.25rem;
          font-weight: 800;
        }
        .back-cart-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-muted);
          font-weight: 600;
          transition: var(--transition);
        }
        .back-cart-btn:hover {
          color: var(--primary);
        }

        .checkout-layout-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 2.5rem;
          align-items: flex-start;
        }

        .checkout-form-container {
          padding: 2rem;
        }
        .checkout-form-container h3, .checkout-summary-container h3 {
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
        }
        .delivery-form {
          margin-top: 1.5rem;
        }
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }
        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }

        .payment-options-box {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border);
        }
        .payment-options-box h4 {
          margin-bottom: 1rem;
          font-size: 1rem;
        }
        .btn-payhere {
          background-color: var(--primary);
          height: 48px;
        }
        .btn-payhere:hover {
          background-color: var(--primary-hover);
        }

        /* Simulator Styles */
        .simulator-card {
          margin-top: 1.5rem;
          background: hsl(30, 20%, 97%);
          border: 1px dashed var(--primary);
          padding: 1.25rem;
          border-radius: var(--radius-md);
        }
        .simulator-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .simulator-icon {
          color: var(--primary);
        }
        .simulator-header h5 {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--secondary);
        }
        .simulator-card p {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
          line-height: 1.4;
        }
        .btn-simulator {
          height: 40px;
          font-size: 0.85rem;
        }

        /* Summary Panel */
        .checkout-summary-container {
          padding: 2rem;
          position: sticky;
          top: 100px;
        }
        .summary-item-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
        }
        .item-name-qty {
          display: flex;
          gap: 0.5rem;
        }
        .summary-item-qty {
          font-weight: 700;
          color: var(--primary);
        }
        .summary-item-name {
          color: var(--secondary);
          font-weight: 500;
        }
        .summary-item-total {
          font-weight: 600;
          color: var(--secondary);
        }
        .checkout-summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
        }
        .checkout-summary-row .label {
          color: var(--text-muted);
        }
        .checkout-summary-row .val {
          font-weight: 600;
          color: var(--secondary);
        }
        .summary-divider {
          height: 1px;
          background-color: var(--border);
        }
        .grand-total-row {
          font-size: 1.15rem;
        }
        .grand-total-row .label {
          font-weight: 700;
          color: var(--secondary);
        }
        .grand-total-row .val {
          font-weight: 800;
          color: var(--primary);
        }
        .free-delivery {
          color: var(--success);
          font-weight: 700;
        }
        .checkout-security-banner {
          margin-top: 1.5rem;
          padding: 0.75rem;
          background-color: var(--bg-accent);
          border-radius: var(--radius-sm);
          display: flex;
          gap: 0.5rem;
          align-items: center;
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.3;
        }

        @media (max-width: 1024px) {
          .checkout-layout-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .checkout-summary-container {
            position: static;
          }
        }
      `}</style>
    </div>
  );
};

export default Checkout;
