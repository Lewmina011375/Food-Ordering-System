import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit2, Trash2, X, Upload } from 'lucide-react';

const ManageFoods = () => {
  console.log('ManageFoods component rendering');
  const { user, showToast } = useAuth();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  console.log('User:', user);
  
  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentFoodId, setCurrentFoodId] = useState('');
  
  // Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Pizza');
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [formLoading, setFormLoading] = useState(false);

  const categories = ['Pizza', 'Burger', 'Cake', 'Pasta', 'Beverage', 'Dessert'];

  const fetchFoodsList = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/foods');
      if (res.ok) {
        const data = await res.json();
        setFoods(data);
      } else {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Failed to fetch foods');
      }
    } catch (err) {
      console.error('Error fetching foods catalog:', err);
      setError(err.message);
      showToast('Failed to load foods catalog', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchFoodsList();
    } else {
      setLoading(false);
    }
  }, [user]);

  const openAddModal = () => {
    setEditMode(false);
    setName('');
    setDescription('');
    setPrice('');
    setCategory('Pizza');
    setImageFile(null);
    setImageUrl('');
    setIsAvailable(true);
    setModalOpen(true);
  };

  const openEditModal = (food) => {
    setEditMode(true);
    setCurrentFoodId(food._id);
    setName(food.name);
    setDescription(food.description);
    setPrice(food.price);
    setCategory(food.category);
    setImageFile(null);
    setImageUrl(food.image);
    setIsAvailable(food.isAvailable);
    setModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !price || !category) {
      showToast('Please fill all mandatory fields.', 'error');
      return;
    }

    setFormLoading(true);
    
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category);
    formData.append('isAvailable', isAvailable);
    
    if (imageFile) {
      formData.append('image', imageFile);
    } else if (imageUrl) {
      formData.append('image', imageUrl);
    }

    try {
      const url = editMode ? `/api/foods/${currentFoodId}` : '/api/foods';
      const method = editMode ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Operation failed');
      }

      showToast(`Food item successfully ${editMode ? 'updated' : 'added'}!`, 'success');
      setModalOpen(false);
      fetchFoodsList();
    } catch (error) {
      console.error('Form submission error:', error);
      showToast(error.message, 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteFood = async (foodId, foodName) => {
    if (!window.confirm(`Are you sure you want to delete "${foodName}" from the menu?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/foods/${foodId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to remove food item');
      }

      showToast(`Removed "${foodName}" from menu.`, 'success');
      fetchFoodsList();
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(price);
  };

  console.log('ManageFoods render state:', { loading, error, foodsLength: foods.length, user });

  return (
    <div className="admin-page section animate-fade-in">
      <div className="container">
        <div className="admin-header mb-5">
          <div className="header-tabs-flex">
            <div>
              <span className="admin-badge">Menu Management</span>
              <h1>Manage Food Catalog</h1>
              <p className="text-muted">Create, edit, and delete food items available on the customer menu</p>
            </div>
            
            <button onClick={openAddModal} className="btn btn-primary btn-add-food">
              <Plus size={16} /> Add New Dish
            </button>
          </div>
          
          <div className="admin-nav-tabs">
            <Link to="/admin" className="tab-btn">Dashboard</Link>
            <Link to="/admin/foods" className="tab-btn active">Manage Foods</Link>
            <Link to="/admin/orders" className="tab-btn">Manage Orders</Link>
            <Link to="/admin/customers" className="tab-btn">Manage Customers</Link>
            <Link to="/admin/payments" className="tab-btn">Manage Payments</Link>
          </div>
        </div>

        {error && (
          <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', backgroundColor: 'var(--danger-light)', border: '1px solid var(--danger)' }}>
            <h3 style={{ color: 'var(--danger)', marginBottom: '0.5rem' }}>Error Loading Foods</h3>
            <p style={{ color: 'var(--text-main)' }}>{error}</p>
            <button onClick={fetchFoodsList} className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>Retry</button>
          </div>
        )}

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem 0' }}>
            <div className="spinner spinner-lg"></div>
          </div>
        ) : foods.length > 0 ? (
          <div className="table-container animate-fade-in">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Availability</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {foods.map((food) => (
                  <tr key={food._id}>
                    <td>
                      <img src={food.image} alt={food.name} className="admin-food-thumb" />
                    </td>
                    <td>
                      <div className="food-name-cell">
                        <strong>{food.name}</strong>
                        <span className="desc-sub">{food.description.substring(0, 50)}...</span>
                      </div>
                    </td>
                    <td><span className="badge badge-primary">{food.category}</span></td>
                    <td className="price-cell">{formatPrice(food.price)}</td>
                    <td>
                      {food.isAvailable ? (
                        <span className="badge badge-success">In Stock</span>
                      ) : (
                        <span className="badge badge-danger">Out of Stock</span>
                      )}
                    </td>
                    <td>
                      <div className="action-buttons-flex">
                        <button onClick={() => openEditModal(food)} className="btn-action edit" title="Edit details">
                          <Edit2 size={14} />
                        </button>
                        <button onClick={() => handleDeleteFood(food._id, food.name)} className="btn-action delete" title="Delete dish">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-catalog text-center glass-card">
            <h3>No Food Items Available</h3>
            <p className="text-muted">Get started by creating your first menu item details.</p>
            <button onClick={openAddModal} className="btn btn-primary btn-sm">Add New Food</button>
          </div>
        )}

        {modalOpen && (
          <div className="modal-overlay animate-fade-in">
            <div className="modal-content glass-card animate-slide-up">
              <div className="modal-header">
                <h3>{editMode ? 'Edit Food Item' : 'Add New Food Item'}</h3>
                <button onClick={() => setModalOpen(false)} className="btn-close-modal">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="modal-form">
                <div className="form-group">
                  <label className="form-label">Dish Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Tandoori Chicken Pizza"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid-2-modal">
                  <div className="form-group">
                    <label className="form-label">Price (LKR) *</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-input"
                      placeholder="e.g. 1800.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select
                      className="form-select"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-input text-area"
                    placeholder="Provide details about size, toppings, crust type, etc..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Food Image File</label>
                  
                  <div className="file-upload-wrapper">
                    <label className="file-upload-box">
                      <input
                        type="file"
                        onChange={(e) => setImageFile(e.target.files[0])}
                        accept="image/*"
                        style={{ display: 'none' }}
                      />
                      <Upload size={20} className="upload-icon" />
                      <span>{imageFile ? imageFile.name : 'Upload New File'}</span>
                    </label>
                    
                    <span className="file-or-span">or enter image URL link</span>
                    
                    <input
                      type="text"
                      className="form-input image-url-input"
                      placeholder="https://images.unsplash.com/..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={isAvailable}
                      onChange={(e) => setIsAvailable(e.target.checked)}
                    />
                    <span>Available / In Stock</span>
                  </label>
                </div>

                <div className="modal-actions">
                  <button type="button" onClick={() => setModalOpen(false)} className="btn btn-ghost">Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={formLoading}>
                    {formLoading ? <div className="spinner"></div> : editMode ? 'Update Dish' : 'Add Dish'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .header-tabs-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
        }
        .btn-add-food {
          height: 44px;
        }
        .admin-food-thumb {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background-color: var(--bg-accent);
        }
        .food-name-cell {
          display: flex;
          flex-direction: column;
        }
        .food-name-cell strong {
          color: var(--secondary);
        }
        .desc-sub {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 400;
        }
        .price-cell {
          font-weight: 700;
          color: var(--secondary);
        }
        .action-buttons-flex {
          display: flex;
          gap: 0.5rem;
        }
        .btn-action {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }
        .btn-action.edit {
          background-color: var(--bg-accent);
          color: var(--secondary);
        }
        .btn-action.edit:hover {
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .btn-action.delete {
          background-color: var(--danger-light);
          color: var(--danger);
        }
        .btn-action.delete:hover {
          background-color: var(--danger);
          color: var(--text-light);
        }
        .empty-catalog {
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          z-index: 150;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .modal-content {
          width: 100%;
          max-width: 550px;
          background-color: var(--bg-card);
          padding: 2rem;
          max-height: 90vh;
          overflow-y: auto;
        }
        .modal-content:hover {
          transform: none;
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
        }
        .btn-close-modal {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
        }
        .btn-close-modal:hover {
          color: var(--secondary);
        }
        .grid-2-modal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .text-area {
          resize: vertical;
          font-family: inherit;
        }
        
        .file-upload-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .file-upload-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border: 1px dashed var(--border);
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
          transition: var(--transition);
        }
        .file-upload-box:hover {
          border-color: var(--primary);
          color: var(--primary);
          background-color: var(--primary-light);
        }
        .upload-icon {
          color: var(--primary);
        }
        .file-or-span {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          text-align: center;
        }
        .image-url-input {
          font-size: 0.85rem;
        }

        .checkbox-group {
          margin-top: 1rem;
        }
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          font-weight: 600;
          color: var(--secondary);
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        @media (max-width: 768px) {
          .header-tabs-flex {
            flex-direction: column;
            align-items: stretch;
            gap: 1.25rem;
          }
          .grid-2-modal {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default ManageFoods;
