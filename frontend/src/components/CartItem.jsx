import React from 'react';
import { useCart } from '../context/CartContext';
import { Plus, Minus, Trash2 } from 'lucide-react';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className="cart-item-row">
      {/* Item Image */}
      <img src={item.image} alt={item.name} className="cart-item-img" />

      {/* Item Details */}
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        <span className="cart-item-unit-price">{formatPrice(item.price)} each</span>
      </div>

      {/* Item Quantity Controller */}
      <div className="cart-item-qty">
        <div className="qty-selector">
          <button onClick={() => updateQuantity(item.food, item.quantity - 1)} className="qty-btn" title="Decrease">
            <Minus size={14} />
          </button>
          <span className="qty-val">{item.quantity}</span>
          <button onClick={() => updateQuantity(item.food, item.quantity + 1)} className="qty-btn" title="Increase">
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Item Total Price */}
      <div className="cart-item-total">
        <span>{formatPrice(item.price * item.quantity)}</span>
      </div>

      {/* Remove Button */}
      <button onClick={() => removeFromCart(item.food, item.name)} className="btn-remove-item" title="Remove item">
        <Trash2 size={16} />
      </button>

      <style>{`
        .cart-item-row {
          display: grid;
          grid-template-columns: 80px 2fr 1fr 1fr auto;
          align-items: center;
          gap: 1.5rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--border);
        }
        .cart-item-row:last-child {
          border-bottom: none;
        }
        .cart-item-img {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background-color: var(--bg-accent);
        }
        .cart-item-name {
          font-size: 1rem;
          color: var(--secondary);
          margin-bottom: 0.25rem;
        }
        .cart-item-unit-price {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .cart-item-qty {
          display: flex;
          justify-content: center;
        }
        .qty-selector {
          display: flex;
          align-items: center;
          background-color: var(--bg-accent);
          border-radius: var(--radius-full);
          padding: 2px;
          border: 1px solid var(--border);
        }
        .qty-btn {
          background-color: var(--bg-card);
          border: none;
          color: var(--secondary);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }
        .qty-btn:hover {
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .qty-val {
          font-weight: 700;
          padding: 0 0.75rem;
          font-size: 0.85rem;
          color: var(--secondary);
          min-width: 20px;
          text-align: center;
        }
        .cart-item-total {
          font-weight: 700;
          font-size: 1rem;
          color: var(--secondary);
          text-align: right;
        }
        .btn-remove-item {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
          padding: 8px;
          border-radius: 50%;
        }
        .btn-remove-item:hover {
          color: var(--danger);
          background-color: var(--danger-light);
        }
        @media (max-width: 768px) {
          .cart-item-row {
            grid-template-columns: 60px 1.5fr 1fr;
            grid-template-rows: auto auto;
            gap: 1rem 0.5rem;
          }
          .cart-item-img {
            width: 60px;
            height: 60px;
            grid-row: span 2;
          }
          .cart-item-details {
            grid-column: 2 / span 2;
          }
          .cart-item-qty {
            grid-column: 2;
            justify-content: flex-start;
          }
          .cart-item-total {
            grid-column: 3;
            text-align: right;
            align-self: center;
          }
          .btn-remove-item {
            grid-column: 4;
            grid-row: 1 / span 2;
            align-self: center;
          }
        }
      `}</style>
    </div>
  );
};

export default CartItem;
