import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const activeUser = user?.user || user;
  const currentUserId = activeUser?._id || activeUser?.id;

  const [profileImage, setProfileImage] = useState('');
  const [userPosts, setUserPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    const fetchUserPosts = async () => {
      if (!currentUserId) {
        setLoadingPosts(false);
        return;
      }

      try {
        setLoadingPosts(true);
        const res = await fetch('http://localhost:5000/api/posts');
        const data = await res.json();
        const allPosts = Array.isArray(data) ? data : data.posts || [];

        const myPosts = allPosts.filter((post) => {
          const authorId = post.author?._id || post.author;
          return String(authorId) === String(currentUserId);
        });

        setUserPosts(myPosts);
      } catch (err) {
        console.error('Failed to load user posts:', err);
      } finally {
        setLoadingPosts(false);
      }
    };

    fetchUserPosts();
  }, [currentUserId]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!activeUser) {
    return (
      <div className="profile-container">
        <div className="profile-top-card" style={{ flexDirection: 'column', textAlign: 'center', gap: '12px' }}>
          <h2>No Developer Logged In</h2>
          <p>Please log in or create an account to view your developer profile, stats, and published posts.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Link
              to="/login"
              style={{
                padding: '10px 22px',
                borderRadius: '8px',
                background: '#7c3aed',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: '600',
              }}
            >
              Go to Log In
            </Link>
            <Link
              to="/signup"
              style={{
                padding: '10px 22px',
                borderRadius: '8px',
                border: '1px solid #7c3aed',
                color: 'inherit',
                textDecoration: 'none',
                fontWeight: '600',
              }}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const avatarSrc =
    profileImage ||
    activeUser.avatarUrl ||
    `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(activeUser.username || 'dev')}`;

  return (
    <div className="profile-container">
      {/* Top Main Card */}
      <div className="profile-top-card" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <label htmlFor="profile-upload" className="profile-avatar-circle" title="Click to upload image">
            <img src={avatarSrc} alt={activeUser.username} />
          </label>
          <input
            type="file"
            id="profile-upload"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />

          <div className="profile-info">
            <h2>{activeUser.username}</h2>
            <p>📧 {activeUser.email}</p>
            {activeUser.bio && <p style={{ marginTop: '6px', opacity: 0.85 }}>{activeUser.bio}</p>}
          </div>
        </div>

        <button
          onClick={handleLogout}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            background: 'rgba(239, 68, 68, 0.15)',
            color: '#f87171',
            cursor: 'pointer',
            fontWeight: '600',
          }}
        >
          Log Out / Switch User
        </button>
      </div>

      {/* Grid Cards for Details */}
      <div className="profile-grid">
        <div className="profile-card">
          <h3>🎓 Education</h3>
          <p>{activeUser.education || 'Computer Science / Software Development'}</p>
        </div>
        <div className="profile-card">
          <h3>💼 Experience</h3>
          <p>{activeUser.experience || 'Full-Stack Web Development (MERN)'}</p>
        </div>
        <div className="profile-card">
          <h3>💻 Currently Working On</h3>
          <p>{activeUser.currentlyWorkingOn || 'code.connect - The Developer Social Hub'}</p>
        </div>
      </div>

      {/* User's Own Posts Section */}
      <div style={{ marginTop: '28px' }}>
        <h3 style={{ marginBottom: '14px' }}>
          Posts by {activeUser.username} ({userPosts.length})
        </h3>

        {loadingPosts ? (
          <p>Loading posts...</p>
        ) : userPosts.length === 0 ? (
          <p style={{ opacity: 0.75 }}>No posts published by {activeUser.username} yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {userPosts.map((post) => (
              <div key={post._id} className="profile-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                    #{post.language || 'code'}
                  </span>
                  <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                    ❤️ {Array.isArray(post.likes) ? post.likes.length : 0} Likes
                  </span>
                </div>
                <p style={{ whiteSpace: 'pre-line', marginBottom: '10px' }}>{post.content}</p>
                {post.codeSnippet && (
                  <pre
                    style={{
                      background: 'rgba(0, 0, 0, 0.35)',
                      padding: '12px',
                      borderRadius: '8px',
                      overflowX: 'auto',
                      fontSize: '0.85rem',
                    }}
                  >
                    <code>{post.codeSnippet}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;