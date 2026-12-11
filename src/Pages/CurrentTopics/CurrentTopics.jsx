import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CurrentTopics = () => {
  const navigate = useNavigate();
  const [topicStats, setTopicStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopicsFromPosts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/posts');
        const data = await res.json();
        const allPosts = Array.isArray(data) ? data : data.posts || [];

        // Count how many posts exist per programming language
        const counts = {};
        allPosts.forEach((post) => {
          const lang = (post.language || 'general').toLowerCase();
          counts[lang] = (counts[lang] || 0) + 1;
        });

        const formatted = Object.entries(counts)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);

        setTopicStats(formatted);
      } catch (err) {
        console.error('Error loading current topics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopicsFromPosts();
  }, []);

  const curatedTechTopics = [
    {
      tag: 'react',
      title: 'React 19 & Modern Hooks',
      desc: 'Component state management, custom hooks, and clean API fetching patterns.',
    },
    {
      tag: 'javascript',
      title: 'Modern ES6+ & Node.js',
      desc: 'Async/await error handling, JWT auth middleware, and array utilities.',
    },
    {
      tag: 'python',
      title: 'Pythonic Data & Automation',
      desc: 'List comprehensions, dictionary merging, and fast backend scripting.',
    },
    {
      tag: 'css',
      title: 'Modern CSS Grid & UI Systems',
      desc: 'Responsive layouts, dark/light theme variables, and clean developer UIs.',
    },
  ];

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ marginBottom: '6px' }}>🔥 Current Topics in Tech</h2>
        <p style={{ opacity: 0.8 }}>
          Live active languages from the community database and trending developer discussions.
        </p>
      </div>

      {/* Live Database Language Breakdown */}
      <div
        style={{
          padding: '20px',
          backgroundColor: 'var(--nav-bg)',
          borderRadius: '12px',
          marginBottom: '24px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <h3 style={{ marginBottom: '14px' }}>📊 Active Languages in Feed</h3>
        {loading ? (
          <p>Counting live topics...</p>
        ) : topicStats.length === 0 ? (
          <p style={{ opacity: 0.75 }}>No topics yet. Create a post to start a topic!</p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {topicStats.map((topic) => (
              <button
                key={topic.name}
                onClick={() => navigate(`/?search=${encodeURIComponent(topic.name)}`)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '20px',
                  border: '1px solid #7c3aed',
                  background: 'rgba(124, 58, 237, 0.15)',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span>#{topic.name}</span>
                <span
                  style={{
                    background: '#7c3aed',
                    color: '#fff',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                  }}
                >
                  {topic.count} {topic.count === 1 ? 'post' : 'posts'}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Curated Discussion Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {curatedTechTopics.map((item) => (
          <div
            key={item.title}
            style={{
              padding: '20px',
              backgroundColor: 'var(--nav-bg)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <span style={{ fontSize: '0.8rem', color: '#a78bfa', fontWeight: '600' }}>
                #{item.tag}
              </span>
              <h3 style={{ margin: '6px 0' }}>{item.title}</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{item.desc}</p>
            </div>
            <button
              onClick={() => navigate(`/?search=${encodeURIComponent(item.tag)}`)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                border: 'none',
                background: '#7c3aed',
                color: '#fff',
                cursor: 'pointer',
                fontWeight: '600',
                alignSelf: 'flex-start',
              }}
            >
              Filter Feed by #{item.tag}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurrentTopics;