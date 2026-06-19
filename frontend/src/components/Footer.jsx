import React from 'react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>🍔 Gourmet Express</h3>
          <p>Savor the taste of exceptional dishes prepared by master chefs, delivered straight to your doorstep in minutes.</p>
        </div>
        
        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/menu">Our Menu</a></li>
            <li><a href="/cart">Your Cart</a></li>
          </ul>
        </div>
        
        <div className="footer-hours">
          <h4>Operating Hours</h4>
          <p>Monday - Friday: 8:00 AM - 10:00 PM</p>
          <p>Saturday - Sunday: 9:00 AM - 11:00 PM</p>
        </div>
        
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p><Phone size={14} /> +94 11 234 5678</p>
          <p><Mail size={14} /> support@gourmetexpress.lk</p>
          <p><MapPin size={14} /> 123 Galle Road, Colombo 03, Sri Lanka</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p>&copy; {new Date().getFullYear()} Gourmet Express. All rights reserved.</p>
          <p className="made-with">
            Made with <Heart size={12} className="heart-icon" /> and powered by 💳 PayHere
          </p>
        </div>
      </div>

      <style>{`
        .app-footer {
          background-color: var(--secondary);
          color: var(--text-light);
          padding: 4rem 0 0 0;
          font-size: 0.9rem;
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1.5fr 1.5fr;
          gap: 3rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .footer-brand h3 {
          color: var(--text-light);
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .footer-brand p {
          color: var(--text-muted);
          line-height: 1.6;
        }
        .footer-links h4, .footer-hours h4, .footer-contact h4 {
          color: var(--text-light);
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          font-family: 'Outfit', sans-serif;
        }
        .footer-links ul {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: 0.75rem;
        }
        .footer-links a {
          color: var(--text-muted);
          transition: var(--transition);
        }
        .footer-links a:hover {
          color: var(--primary);
          padding-left: 4px;
        }
        .footer-hours p, .footer-contact p {
          color: var(--text-muted);
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer-bottom {
          background-color: hsl(222, 47%, 7%);
          padding: 1.5rem 0;
          color: var(--text-muted);
          font-size: 0.8rem;
        }
        .footer-bottom-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .made-with {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .heart-icon {
          color: var(--danger);
          fill: var(--danger);
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .footer-bottom-flex {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
