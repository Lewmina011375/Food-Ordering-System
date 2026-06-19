import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User as UserIcon } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loadingState, setLoadingState] = useState(false);
  const { user, register, showToast } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    if (password.length < 6) {
      showToast('Password must be at least 6 characters long.', 'error');
      return;
    }

    setLoadingState(true);
    const result = await register(name, email, password);
    setLoadingState(false);
    
    if (result.success) {
      // Navigation is handled by useEffect
    }
  };

  return (
    <div className="auth-page-container section">
      <div className="container auth-flex">
        <div className="glass-card auth-card animate-slide-up">
          <div className="auth-header text-center">
            <div className="auth-icon-circle animate-float">
              <UserPlus size={28} />
            </div>
            <h2>Create your account</h2>
            <p>Join Gourmet Express and enjoy your favorite meals</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <UserIcon size={18} className="input-icon" />
                <input
                  type="text"
                  className="form-input"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  className="form-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  className="form-input"
                  placeholder="•••••••• (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full btn-auth" disabled={loadingState}>
              {loadingState ? <div className="spinner"></div> : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer text-center">
            <p>Already have an account? <Link to="/login">Sign in here</Link></p>
          </div>
        </div>
      </div>

      <style>{`
        .auth-page-container {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, hsl(30, 20%, 98%) 0%, hsl(14, 100%, 96%) 100%);
        }
        .auth-flex {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }
        .auth-card {
          width: 100%;
          max-width: 450px;
          padding: 3rem 2.5rem;
        }
        .auth-icon-circle {
          background-color: var(--primary-light);
          color: var(--primary);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem auto;
          box-shadow: 0 8px 20px rgba(255, 107, 74, 0.15);
        }
        .auth-header h2 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }
        .auth-header p {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 2rem;
        }
        .auth-form {
          margin-bottom: 2rem;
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
        .w-full {
          width: 100%;
        }
        .btn-auth {
          height: 48px;
          margin-top: 1rem;
        }
        .auth-footer p {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .auth-footer a {
          color: var(--primary);
          font-weight: 600;
          transition: var(--transition);
        }
        .auth-footer a:hover {
          color: var(--primary-hover);
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Register;
