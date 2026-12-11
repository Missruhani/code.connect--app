import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Explore.css';

const Explore = () => {
  const navigate = useNavigate();
  const [topPosts, setTopPosts] = useState([]);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/posts');
        const data = await res.json();
        const allPosts = Array.isArray(data) ? data : data.posts || [];

        // Sort posts by highest number of likes
        const sorted = [...allPosts].sort(
          (a, b) => (b.likes?.length || 0) - (a.likes?.length || 0)
        );
        setTopPosts(sorted.slice(0, 3));
      } catch (err) {
        console.error('Failed to load trending posts:', err);
      }
    };

    fetchTrending();
  }, []);

  return (
    <div className="explore-container">
      <div className="explore-header">
        <h2>🌍 Explore</h2>
        <p>Discover trending code snippets, developers, and projects.</p>
      </div>

      <div className="explore-grid">
        <div className="explore-card">
          <h3>#JavaScript</h3>
          <p>Explore async/await patterns, ES6+ tricks, and Express middleware.</p>
          <button
            className="explore-btn"
            onClick={() => navigate('/?search=javascript')}
          >
            View Topic
          </button>
        </div>

        <div className="explore-card">
          <h3>#Python</h3>
          <p>Clean one-liners, list comprehensions, and dictionary utilities.</p>
          <button
            className="explore-btn"
            onClick={() => navigate('/?search=python')}
          >
            View Topic
          </button>
        </div>

        <div className="explore-card">
          <h3>#CSS</h3>
          <p>Modern CSS Grid layouts, responsive design, and UI styling tricks.</p>
          <button
            className="explore-btn"
            onClick={() => navigate('/?search=css')}
          >
            View Topic
          </button>
        </div>
      </div>

      {/* Live Most-Liked Snippets from MongoDB */}
      {topPosts.length > 0 && (
        <div style={{ marginTop: '32px' }}>
          <h3 style={{ marginBottom: '14px' }}>🔥 Most Liked Snippets</h3>
          <div className="explore-grid">
            {topPosts.map((post) => (
              <div key={post._id} className="explore-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <strong>@{post.author?.username || 'developer'}</strong>
                  <span>❤️ {post.likes?.length || 0}</span>
                </div>
                <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>{post.content}</p>
                <button
                  className="explore-btn"
                  onClick={() => navigate('/')}
                >
                  Open in Feed
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;