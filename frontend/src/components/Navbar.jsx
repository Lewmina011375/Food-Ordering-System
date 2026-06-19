import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Menu as MenuIcon, X, LogOut, User as UserIcon, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const canViewCart = !user || user.role === 'customer';
  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar-header">
      <div className="container header-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <span className="logo-icon">🍔</span>
          <span className="logo-text">Gourmet<span>Express</span></span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/menu" className={`nav-link ${isActive('/menu') ? 'active' : ''}`}>Menu</Link>
          
          {user && user.role === 'customer' && (
            <Link to="/orders" className={`nav-link ${isActive('/orders') ? 'active' : ''}`}>My Orders</Link>
          )}

          {user && user.role === 'admin' && (
            <Link to="/admin" className={`nav-link admin-indicator ${isActive('/admin') ? 'active' : ''}`}>
              <Shield size={16} /> Admin Panel
            </Link>
          )}
        </nav>

        {/* Right Action Buttons */}
        <div className="header-actions">
          {canViewCart && (
            <Link to="/cart" className="cart-btn-link" title="Shopping Cart">
              <div className="cart-icon-wrapper">
                <ShoppingBag size={22} />
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>
            </Link>
          )}

          {user ? (
            <div className="user-profile-menu">
              <span className="user-greeting">
                <UserIcon size={16} /> Hi, {user.name.split(' ')[0]}
              </span>
              <button onClick={handleLogout} className="btn-logout" title="Log Out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="auth-btns">
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-sidebar animate-fade-in">
          <div className="mobile-sidebar-links">
            <Link to="/" className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/menu" className={`mobile-nav-link ${isActive('/menu') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Menu</Link>
            
            {canViewCart && (
              <>
                {user && user.role === 'customer' && (
                  <Link to="/orders" className={`mobile-nav-link ${isActive('/orders') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>My Orders</Link>
                )}
                <Link to="/cart" className={`mobile-nav-link ${isActive('/cart') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Shopping Cart ({totalItems})</Link>
              </>
            )}

            {user && user.role === 'admin' && (
              <>
                <Link to="/admin" className={`mobile-nav-link ${isActive('/admin') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Admin Dashboard</Link>
                <Link to="/admin/foods" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Manage Foods</Link>
                <Link to="/admin/orders" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Manage Orders</Link>
                <Link to="/admin/customers" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Manage Customers</Link>
                <Link to="/admin/payments" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Manage Payments</Link>
              </>
            )}

            {user ? (
              <button onClick={handleLogout} className="btn btn-secondary mobile-logout-btn">
                <LogOut size={18} /> Logout
              </button>
            ) : (
              <div className="mobile-auth-btns">
                <Link to="/login" className="btn btn-outline" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                <Link to="/register" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>Register</Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navbar local styles embedded to ensure premium look and isolation */}
      <style>{`
        .navbar-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
        }
        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
        }
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 800;
          font-size: 1.5rem;
          font-family: 'Outfit', sans-serif;
        }
        .logo-icon {
          font-size: 1.8rem;
        }
        .logo-text {
          color: var(--secondary);
        }
        .logo-text span {
          color: var(--primary);
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-link {
          font-weight: 500;
          color: var(--text-muted);
          transition: var(--transition);
          position: relative;
          padding: 0.5rem 0;
        }
        .nav-link:hover {
          color: var(--secondary);
        }
        .nav-link.active {
          color: var(--primary);
          font-weight: 600;
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: var(--primary);
          border-radius: var(--radius-full);
        }
        .admin-indicator {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          background-color: var(--secondary);
          color: var(--text-light) !important;
          padding: 0.4rem 0.8rem !important;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
        }
        .admin-indicator:hover {
          background-color: var(--secondary-light);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .cart-btn-link {
          color: var(--secondary);
          transition: var(--transition);
        }
        .cart-btn-link:hover {
          color: var(--primary);
          transform: scale(1.05);
        }
        .cart-icon-wrapper {
          position: relative;
          display: flex;
          padding: 6px;
        }
        .cart-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background-color: var(--primary);
          color: var(--text-light);
          font-size: 0.7rem;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-card);
        }
        .user-profile-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
          border-left: 1px solid var(--border);
          padding-left: 1rem;
        }
        .user-greeting {
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--secondary);
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .btn-logout {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
          padding: 4px;
        }
        .btn-logout:hover {
          color: var(--danger);
          transform: scale(1.05);
        }
        .btn-sm {
          padding: 0.5rem 1.2rem;
          font-size: 0.875rem;
        }
        .auth-btns {
          display: flex;
          gap: 0.5rem;
        }
        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--secondary);
          cursor: pointer;
        }
        
        /* Mobile menu sidebar */
        .mobile-sidebar {
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          height: calc(100vh - 80px);
          background-color: var(--bg-card);
          z-index: 99;
          padding: 2rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }
        .mobile-sidebar-links {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .mobile-nav-link {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--secondary);
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border);
        }
        .mobile-nav-link.active {
          color: var(--primary);
        }
        .mobile-logout-btn {
          margin-top: 2rem;
          width: 100%;
        }
        .mobile-auth-btns {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1rem;
        }

        @media (max-width: 768px) {
          .desktop-nav, .user-profile-menu, .auth-btns, .cart-btn-link {
            display: none;
          }
          .mobile-menu-toggle {
            display: block;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
