import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const usernameRef = useRef();
  const navigate = useNavigate();
  const { login, isAuthenticated} = useAuth();

  useEffect(() => {
    usernameRef.current?.focus();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('All fields must be filled in');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await login(username, password);
      navigate('/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="login-card">
        <h2 className="login-title">
         Login
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
             Username:
            </label>
            <input
              ref={usernameRef}
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
              placeholder="Enter username"
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label">
             Password:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Enter password"
              disabled={loading}
            />
          </div>
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="submit-button"
          >
            {loading ? 'Connecting...' : 'Login'}
          </button>
          <div className="register-link-container">
            <span className="register-link-text">Don't have an account? </span>
            <Link to="/register" className="register-link">
             Register here
            </Link>
          </div>
        </form>
      </div>
  );
};

export default Login;