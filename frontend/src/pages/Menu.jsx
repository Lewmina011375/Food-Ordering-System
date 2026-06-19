import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import { Search, SlidersHorizontal } from 'lucide-react';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchText, setSearchText] = useState('');

  const activeCategory = searchParams.get('category') || 'All';

  // Fetch foods whenever category changes
  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      try {
        let url = '/api/foods';
        const params = [];
        
        if (activeCategory && activeCategory !== 'All') {
          params.push(`category=${activeCategory}`);
        }
        if (searchText) {
          params.push(`search=${encodeURIComponent(searchText)}`);
        }
        
        if (params.length > 0) {
          url += `?${params.join('&')}`;
        }

        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          setFoods(data);
        }
      } catch (err) {
        console.error('Error fetching foods menu:', err);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search input to avoid hitting backend on every keystroke
    const timer = setTimeout(() => {
      fetchFoods();
    }, 300);

    return () => clearTimeout(timer);
  }, [activeCategory, searchText]);

  const categories = ['All', 'Pizza', 'Burger', 'Cake', 'Pasta', 'Beverage', 'Dessert'];

  const handleCategoryClick = (category) => {
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="menu-page section">
      <div className="container">
        {/* Menu Header */}
        <div className="menu-header-flex mb-5">
          <div>
            <h1 className="menu-page-title">Discover Our Menu</h1>
            <p className="text-muted">Fresh, flavorful, and delivered hot to your doorstep</p>
          </div>
          
          {/* Search Box */}
          <div className="search-box-wrapper">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="form-input search-input"
              placeholder="Search for dishes..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>

        {/* Categories Tabs Filter */}
        <div className="category-tabs-container mb-5">
          <SlidersHorizontal size={16} className="filter-icon" />
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`category-tab-btn ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
            <div className="spinner spinner-lg"></div>
          </div>
        ) : foods.length > 0 ? (
          <div className="grid-4 animate-fade-in">
            {foods.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        ) : (
          <div className="no-results-card text-center glass-card animate-slide-up">
            <span style={{ fontSize: '3rem' }}>🔍</span>
            <h3>No Dishes Found</h3>
            <p className="text-muted">We couldn't find any food items matching your active filters or query. Try another search terms!</p>
            <button onClick={() => { setSearchText(''); handleCategoryClick('All'); }} className="btn btn-primary btn-sm">
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      <style>{`
        .menu-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
        }
        .menu-page-title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }
        .search-box-wrapper {
          position: relative;
          width: 100%;
          max-width: 350px;
        }
        .search-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-input {
          padding-left: 3rem !important;
          border-radius: var(--radius-full) !important;
          height: 48px;
        }
        
        /* Category Tabs */
        .category-tabs-container {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1rem;
          overflow-x: auto;
          scrollbar-width: none; /* Firefox */
        }
        .category-tabs-container::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }
        .filter-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .category-tabs {
          display: flex;
          gap: 0.75rem;
        }
        .category-tab-btn {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
          white-space: nowrap;
        }
        .category-tab-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }
        .category-tab-btn.active {
          background-color: var(--primary);
          color: var(--text-light);
          border-color: var(--primary);
          box-shadow: var(--shadow-glow);
        }

        /* No results card */
        .no-results-card {
          padding: 4rem 2rem;
          max-width: 500px;
          margin: 3rem auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .menu-header-flex {
            flex-direction: column;
            align-items: stretch;
            gap: 1.5rem;
          }
          .search-box-wrapper {
            max-width: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Menu;
