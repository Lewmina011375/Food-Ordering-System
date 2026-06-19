import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Minus, ShoppingCart } from 'lucide-react';

const FoodCard = ({ food }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Find if item is already in cart
  const cartItem = cartItems.find((item) => item.food === food._id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  const isCustomer = !user || user.role === 'customer';

  return (
    <div className={`food-card ${!food.isAvailable ? 'sold-out' : ''}`}>
      {/* Category Badge */}
      <span className="food-category-badge">{food.category}</span>
      
      {/* Food Image */}
      <div className="food-img-container">
        <img src={food.image} alt={food.name} loading="lazy" />
        {!food.isAvailable && <div className="out-of-stock-overlay">Out of Stock</div>}
      </div>

      {/* Food Content */}
      <div className="food-card-body">
        <h3 className="food-title">{food.name}</h3>
        <p className="food-description">{food.description}</p>
        
        <div className="food-card-footer">
          <span className="food-price">{formatPrice(food.price)}</span>
          
          {/* Only show cart actions for customers or guests */}
          {isCustomer && (
            <div className="food-cart-actions">
              {!food.isAvailable ? (
                <button className="btn-add-cart" disabled>Unavailable</button>
              ) : cartItem ? (
                <div className="food-cart-actions">
                  <div className="qty-selector">
                    <button onClick={() => updateQuantity(food._id, cartItem.quantity - 1)} className="qty-btn">
                      <Minus size={14} />
                    </button>
                    <span className="qty-val">{cartItem.quantity}</span>
                    <button onClick={() => updateQuantity(food._id, cartItem.quantity + 1)} className="qty-btn">
                      <Plus size={14} />
                    </button>
                  </div>
                  <button onClick={() => navigate('/cart')} className="btn-view-cart">
                    View cart
                  </button>
                </div>
              ) : (
                <button onClick={() => addToCart(food)} className="btn-add-cart">
                  <ShoppingCart size={16} /> Add
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .food-card {
          background-color: var(--bg-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          transition: var(--transition);
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .food-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-hover);
        }
        .food-category-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: var(--secondary);
          color: var(--text-light);
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-full);
          font-size: 0.7rem;
          font-weight: 700;
          z-index: 2;
          text-transform: uppercase;
        }
        .food-img-container {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
          background-color: var(--bg-accent);
        }
        .food-img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .food-card:hover .food-img-container img {
          transform: scale(1.08);
        }
        .out-of-stock-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.6);
          color: var(--text-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.1rem;
          z-index: 1;
        }
        .food-card-body {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .food-title {
          font-size: 1.15rem;
          color: var(--secondary);
          margin-bottom: 0.5rem;
        }
        .food-description {
          color: var(--text-muted);
          font-size: 0.85rem;
          line-height: 1.5;
          margin-bottom: 1.25rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
          height: 2.55rem;
        }
        .food-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }
        .food-price {
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--secondary);
        }
        .btn-add-cart {
          background-color: var(--primary);
          color: var(--text-light);
          border: none;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .btn-add-cart:hover {
          background-color: var(--primary-hover);
          transform: translateY(-1px);
        }
        .food-cart-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-view-cart {
          background: var(--bg-accent);
          border: 1px solid var(--border);
          color: var(--primary);
          padding: 0.45rem 0.7rem;
          border-radius: var(--radius-full);
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          transition: var(--transition);
        }
        .btn-view-cart:hover {
          background: var(--primary-light);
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
          min-width: 24px;
          text-align: center;
        }
        .sold-out {
          opacity: 0.75;
        }
      `}</style>
    </div>
  );
};

export default FoodCard;
