import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Prevents the app from briefly flashing the login screen while verifying the token
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px', color: '#888' }}>
        <h2>Loading your profile...</h2>
      </div>
    );
  }

  // If there is no user, bounce them to the login route and replace the browser history
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If the user is successfully authenticated, let them see the page
  return children;
};

export default ProtectedRoute;