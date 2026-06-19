import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import { ArrowRight, Truck, Award, ShieldCheck, Clock } from 'lucide-react';

const Home = () => {
  const [featuredFoods, setFeaturedFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await fetch('/api/foods');
        if (res.ok) {
          const data = await res.json();
          // Take first 4 items as featured
          setFeaturedFoods(data.slice(0, 4));
        }
      } catch (err) {
        console.error('Error fetching featured foods:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  const categories = [
    { name: 'Pizza', emoji: '🍕', color: '#ffedd5' },
    { name: 'Burger', emoji: '🍔', color: '#fee2e2' },
    { name: 'Cake', emoji: '🍰', color: '#f3e8ff' },
    { name: 'Pasta', emoji: '🍝', color: '#fef9c3' },
    { name: 'Beverage', emoji: '🥤', color: '#e0f2fe' },
    { name: 'Dessert', emoji: '🍨', color: '#dcfce7' },
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Banner Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-tagline animate-float">🚀 Fast & Reliable Delivery</span>
            <h1 className="hero-title">Delicious Food, Made Easy</h1>
            <p className="hero-description">
              Order your favorite pizzas, premium burgers, decadent cakes, and more from the comfort of your home. Secure checkout by PayHere sandbox.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary">
                Order Online Now <ArrowRight size={18} />
              </Link>
              <Link to="/menu" className="btn btn-ghost">View All Menu</Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800" 
              alt="Gourmet Platter" 
              className="hero-img animate-float"
            />
          </div>
        </div>
      </section>

      {/* Categories Explorer Section */}
      <section className="section categories-section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Explore Categories</h2>
            <p className="section-subtitle">Jump straight to what you crave right now</p>
          </div>

          <div className="grid-6 categories-grid">
            {categories.map((cat) => (
              <div 
                key={cat.name} 
                className="category-card" 
                onClick={() => navigate(`/menu?category=${cat.name}`)}
                style={{ '--cat-bg': cat.color }}
              >
                <span className="category-emoji">{cat.emoji}</span>
                <span className="category-name">{cat.name}s</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menus Section */}
      <section className="section featured-section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Chef's Recommendations</h2>
            <p className="section-subtitle">Our most popular and highly rated culinary creations</p>
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
              <div className="spinner spinner-lg"></div>
            </div>
          ) : featuredFoods.length > 0 ? (
            <div className="grid-4">
              {featuredFoods.map((food) => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted">No dishes currently listed in menu.</p>
          )}

          <div className="text-center view-more-wrapper">
            <Link to="/menu" className="btn btn-outline">
              Explore Full Catalog <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Banner Section */}
      <section className="section features-banner">
        <div className="container grid-3 features-grid">
          <div className="feature-item glass-card">
            <div className="feature-icon"><Truck size={24} /></div>
            <h3>Super Fast Delivery</h3>
            <p>Your food will be delivered warm and fresh to your shipping address in under 45 minutes guaranteed.</p>
          </div>
          <div className="feature-item glass-card">
            <div className="feature-icon"><Award size={24} /></div>
            <h3>Master Chef Recipes</h3>
            <p>Every single dish on our menu is prepared using locally sourced premium ingredients and authentic culinary designs.</p>
          </div>
          <div className="feature-item glass-card">
            <div className="feature-icon"><ShieldCheck size={24} /></div>
            <h3>PayHere Sandbox</h3>
            <p>Seamlessly process mock transactions in Sri Lanka's leading sandbox gateway with detailed checkout hashing.</p>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, hsl(30, 20%, 98%) 0%, hsl(14, 100%, 94%) 100%);
          padding: 6rem 0;
          overflow: hidden;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          align-items: center;
          gap: 4rem;
        }
        .hero-tagline {
          display: inline-block;
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 0.85rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 12px rgba(255, 107, 74, 0.1);
        }
        .hero-title {
          font-size: 4rem;
          font-weight: 900;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          letter-spacing: -1px;
        }
        .hero-description {
          color: var(--text-muted);
          font-size: 1.15rem;
          margin-bottom: 2.5rem;
          max-width: 550px;
        }
        .hero-actions {
          display: flex;
          gap: 1.25rem;
        }
        .hero-image-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .hero-img {
          width: 100%;
          max-width: 500px;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          border: 4px solid var(--bg-card);
        }
        
        /* Categories */
        .categories-section {
          background-color: var(--bg-card);
        }
        .grid-6 {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 1.5rem;
        }
        .category-card {
          background-color: var(--cat-bg);
          border-radius: var(--radius-md);
          padding: 2rem 1rem;
          text-align: center;
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          border: 1px solid transparent;
        }
        .category-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-md);
          border-color: rgba(0, 0, 0, 0.05);
        }
        .category-emoji {
          font-size: 3rem;
          transition: transform 0.3s ease;
        }
        .category-card:hover .category-emoji {
          transform: scale(1.15);
        }
        .category-name {
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
          color: var(--secondary);
          font-size: 1rem;
        }

        /* Recommendation Section */
        .view-more-wrapper {
          margin-top: 3.5rem;
        }

        /* Features Section */
        .features-banner {
          background-color: var(--bg-accent);
        }
        .feature-item {
          padding: 3rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .feature-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: var(--primary);
          color: var(--text-light);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.5rem;
          box-shadow: var(--shadow-glow);
        }
        .feature-item h3 {
          font-size: 1.25rem;
        }
        .feature-item p {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.6;
        }

        @media (max-width: 1024px) {
          .hero-title { font-size: 3rem; }
          .grid-6 { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 768px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }
          .hero-description {
            margin: 0 auto 2rem auto;
          }
          .hero-actions {
            justify-content: center;
          }
          .grid-6 {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
