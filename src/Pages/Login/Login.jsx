import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import './Login.css';

const Login = () => {
  // 1. Setup the state for our inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // 2. Bring in the auth tools
  const { login } = useAuth();
  const navigate = useNavigate();

  // 3. Handle what happens when they click Log In
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await login(email, password);
      navigate('/'); // Sends them to the home page!
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome to &lt;code.connect/&gt;</h2>
        <p className="login-subtitle">The developer social hub.</p>

        {/* This will show a red error if they type the wrong password */}
        {error && <p style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}

        {/* We added onSubmit={handleSubmit} here */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email Address</label>
            {/* We linked the value to React state here */}
            <input 
              type="email" 
              placeholder="dev@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            {/* We linked the value to React state here */}
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {/* Changed type="button" to type="submit" so hitting Enter works */}
          <button type="submit" className="login-btn">Log In</button>
        </form>

        <p className="signup-prompt">
          {/* Replaced the hardcoded span with a real React Router Link */}
          Don't have an account? <Link to="/signup" className="highlight">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;