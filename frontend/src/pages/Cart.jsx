import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { ArrowRight, ShoppingCart, Trash2 } from 'lucide-react';

const Cart = () => {
  const { cartItems, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const deliveryFee = totalAmount > 2500 || totalAmount === 0 ? 0 : 250;
  const grandTotal = totalAmount + deliveryFee;

  return (
    <div className="cart-page section animate-fade-in">
      <div className="container">
        <h1 className="cart-page-title mb-4">Your Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart-card glass-card text-center animate-slide-up">
            <div className="empty-cart-icon">🛒</div>
            <h3>Your Cart is Empty</h3>
            <p className="text-muted">Looks like you haven't added any delicious items to your order yet.</p>
            <Link to="/menu" className="btn btn-primary btn-sm">
              Browse Our Menu
            </Link>
          </div>
        ) : (
          <div className="cart-layout-grid">
            {/* Cart Items List */}
            <div className="cart-items-container glass-card">
              <div className="cart-items-header">
                <h3>Order Items</h3>
                <button onClick={clearCart} className="btn-clear-cart" title="Clear all items">
                  <Trash2 size={16} /> Clear Cart
                </button>
              </div>
              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <CartItem key={item.food} item={item} />
                ))}
              </div>
            </div>

            {/* Summary Panel */}
            <div className="order-summary-panel glass-card">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span className="row-label">Subtotal</span>
                <span className="row-val">{formatPrice(totalAmount)}</span>
              </div>
              
              <div className="summary-row">
                <span className="row-label">Delivery Fee</span>
                <span className="row-val">
                  {deliveryFee === 0 ? (
                    <span className="free-delivery">FREE</span>
                  ) : (
                    formatPrice(deliveryFee)
                  )}
                </span>
              </div>

              {deliveryFee > 0 && (
                <div className="delivery-promo-banner">
                  💡 Free delivery on orders above LKR 2,500.00!
                </div>
              )}

              <div className="summary-divider"></div>

              <div className="summary-row total-row">
                <span className="row-label">Total Amount</span>
                <span className="row-val">{formatPrice(grandTotal)}</span>
              </div>

              <div className="checkout-cta-banner">
                <span>Ready to place your order?</span>
              </div>

              <button 
                onClick={() => navigate('/checkout')} 
                className="btn btn-primary w-full btn-checkout-cta"
              >
                Place Order <ArrowRight size={18} />
              </button>
              
              <div className="text-center back-menu-link">
                <Link to="/menu">Continue Shopping</Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .cart-page-title {
          font-size: 2.25rem;
          font-weight: 800;
        }
        
        /* Empty Cart */
        .empty-cart-card {
          padding: 5rem 2rem;
          max-width: 500px;
          margin: 2rem auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }
        .empty-cart-icon {
          font-size: 4rem;
        }

        /* Cart Grid Layout */
        .cart-layout-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2.5rem;
          align-items: flex-start;
        }

        .cart-items-container {
          padding: 2rem;
        }
        .cart-items-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }
        .btn-clear-cart {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 600;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: var(--transition);
        }
        .btn-clear-cart:hover {
          color: var(--danger);
        }

        /* Summary Panel */
        .order-summary-panel {
          padding: 2rem;
          position: sticky;
          top: 100px;
        }
        .order-summary-panel h3 {
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }
        .row-label {
          color: var(--text-muted);
        }
        .row-val {
          font-weight: 600;
          color: var(--secondary);
        }
        .free-delivery {
          color: var(--success);
          font-weight: 700;
        }
        .delivery-promo-banner {
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .summary-divider {
          height: 1px;
          background-color: var(--border);
          margin: 1.5rem 0;
        }
        .total-row {
          font-size: 1.2rem;
          margin-bottom: 2rem;
        }
        .total-row .row-label {
          font-weight: 700;
          color: var(--secondary);
        }
        .total-row .row-val {
          font-weight: 800;
          color: var(--primary);
        }
        .checkout-cta-banner {
          margin-bottom: 0.75rem;
          text-align: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary);
          background: var(--primary-light);
          border-radius: var(--radius-sm);
          padding: 0.65rem 0.75rem;
        }
        .btn-checkout-cta {
          height: 52px;
          font-size: 0.98rem;
          font-weight: 700;
          box-shadow: var(--shadow-sm);
        }
        .back-menu-link {
          margin-top: 1.25rem;
          font-size: 0.9rem;
        }
        .back-menu-link a {
          color: var(--text-muted);
          font-weight: 600;
          transition: var(--transition);
        }
        .back-menu-link a:hover {
          color: var(--primary);
          text-decoration: underline;
        }

        @media (max-width: 1024px) {
          .cart-layout-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .order-summary-panel {
            position: static;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
