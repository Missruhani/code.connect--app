import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const activeUser = user?.user || user;

  const [compactFeed, setCompactFeed] = useState(
    localStorage.getItem('compactFeed') === 'true'
  );
  const [emailNotifications, setEmailNotifications] = useState(
    localStorage.getItem('emailNotifications') !== 'false'
  );
  const [savedMessage, setSavedMessage] = useState('');

  const handleSavePreferences = (e) => {
    e.preventDefault();
    localStorage.setItem('compactFeed', String(compactFeed));
    localStorage.setItem('emailNotifications', String(emailNotifications));
    setSavedMessage('✅ Preferences saved!');
    setTimeout(() => setSavedMessage(''), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ marginBottom: '6px' }}>⚙️ Account & App Settings</h2>
        <p style={{ opacity: 0.8 }}>
          Manage your active developer session and interface preferences.
        </p>
      </div>

      {/* Active Session Card */}
      <div
        style={{
          padding: '20px',
          backgroundColor: 'var(--nav-bg)',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
          marginBottom: '20px',
        }}
      >
        <h3 style={{ marginBottom: '12px' }}>🔐 Active Session</h3>
        {activeUser ? (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <p style={{ margin: '4px 0' }}>
                <strong>Username:</strong> {activeUser.username}
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Email:</strong> {activeUser.email}
              </p>
              <p style={{ margin: '4px 0', fontSize: '0.85rem', color: '#4ade80' }}>
                ● Connected to MongoDB Atlas via JWT Auth
              </p>
            </div>

            <button
              onClick={handleLogout}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                background: 'rgba(239, 68, 68, 0.15)',
                color: '#f87171',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              Log Out / Switch Account
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ opacity: 0.8 }}>You are currently browsing as a guest.</p>
            <button
              onClick={() => navigate('/login')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                background: '#7c3aed',
                color: '#fff',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              Log In
            </button>
          </div>
        )}
      </div>

      {/* Preferences Form */}
      <form
        onSubmit={handleSavePreferences}
        style={{
          padding: '20px',
          backgroundColor: 'var(--nav-bg)',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
        }}
      >
        <h3 style={{ marginBottom: '14px' }}>🎛️ Feed & Notification Preferences</h3>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '12px',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={(e) => setEmailNotifications(e.target.checked)}
          />
          <span>Notify me when another developer likes my code snippets</span>
        </label>

        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '18px',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={compactFeed}
            onChange={(e) => setCompactFeed(e.target.checked)}
          />
          <span>Enable compact code snippet spacing</span>
        </label>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            type="submit"
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              border: 'none',
              background: '#7c3aed',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            Save Preferences
          </button>
          {savedMessage && <span style={{ color: '#4ade80', fontWeight: '600' }}>{savedMessage}</span>}
        </div>
      </form>
    </div>
  );
};

export default Settings;