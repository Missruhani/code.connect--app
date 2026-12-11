import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import './Signup.css';

const Signup = () => {
  // 1. Added email and error states
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // 2. Bring in the real backend signup function
  const { signup } = useAuth(); 
  const navigate = useNavigate();

  // 3. Connect the form to our backend API
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      setError('');
      // Sends data to MongoDB and logs the user in!
      await signup(username, email, password); 
      navigate('/'); 
    } catch (err) {
      setError(err.message); 
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Join &lt;code.connect/&gt;</h2>
        <p className="signup-subtitle">Create your developer account.</p>
        
        {/* Displays backend errors (e.g., "User already exists") */}
        {error && <p style={{ color: '#ff4d4d', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}
        
        <form className="signup-form" onSubmit={handleSignup}>
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              placeholder="e.g., dev_ruhani" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* New Email input required by our backend User Model */}
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="ruhani@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="signup-submit-btn">Sign Up</button>
        </form>
        
        <p className="login-prompt">
          Already have an account? <Link to="/login" className="highlight">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;