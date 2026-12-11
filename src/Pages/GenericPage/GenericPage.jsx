import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const GenericPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pageKey = (id || '').toLowerCase();

  const [posts, setPosts] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommunityData = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5000/api/posts');
        const data = await res.json();
        const allPosts = Array.isArray(data) ? data : data.posts || [];
        setPosts(allPosts);

        // Build unique developer profiles & stats from live posts
        const devMap = {};
        allPosts.forEach((post) => {
          const author = post.author;
          if (!author || !author._id) return;

          if (!devMap[author._id]) {
            devMap[author._id] = {
              _id: author._id,
              username: author.username || 'Developer',
              email: author.email || '',
              bio: author.bio || 'Active contributor on code.connect',
              avatarUrl: author.avatarUrl || '',
              postCount: 0,
              totalLikes: 0,
            };
          }

          devMap[author._id].postCount += 1;
          devMap[author._id].totalLikes += Array.isArray(post.likes) ? post.likes.length : 0;
        });

        setDevelopers(Object.values(devMap));
      } catch (err) {
        console.error('Failed to load community data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCommunityData();
  }, [pageKey]);

  if (loading) {
    return (
      <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
        <p>Loading live {pageKey || 'module'} data...</p>
      </div>
    );
  }

  // COMMUNITY VIEW
  if (pageKey === 'community') {
    return (
      <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ marginBottom: '6px' }}>👥 Developer Community</h2>
          <p style={{ opacity: 0.8 }}>
            Active developers sharing code snippets and building together on &lt;code.connect/&gt;.
          </p>
        </div>

        {developers.length === 0 ? (
          <p style={{ opacity: 0.75 }}>No active developers found yet.</p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            {developers.map((dev) => {
              const avatarSrc =
                dev.avatarUrl ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(dev.username)}`;

              return (
                <div
                  key={dev._id}
                  style={{
                    padding: '20px',
                    backgroundColor: 'var(--nav-bg)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img
                      src={avatarSrc}
                      alt={dev.username}
                      style={{ width: '48px', height: '48px', borderRadius: '50%' }}
                    />
                    <div>
                      <h3 style={{ margin: 0 }}>@{dev.username}</h3>
                      {dev.email && (
                        <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{dev.email}</span>
                      )}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', opacity: 0.85, margin: 0 }}>{dev.bio}</p>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <span style={{ fontSize: '0.85rem', opacity: 0.85 }}>
                      📝 {dev.postCount} {dev.postCount === 1 ? 'post' : 'posts'} · ❤️ {dev.totalLikes} likes
                    </span>
                    <button
                      onClick={() => navigate(`/?search=${encodeURIComponent(dev.username)}`)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#7c3aed',
                        color: '#fff',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.85rem',
                      }}
                    >
                      View Posts
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // DISCOVER VIEW
  if (pageKey === 'discover') {
    const languages = [...new Set(posts.map((p) => (p.language || 'code').toLowerCase()))];

    return (
      <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ marginBottom: '6px' }}>🧭 Discover Code & Developers</h2>
          <p style={{ opacity: 0.8 }}>
            Browse live code snippets by language or jump straight into recent community posts.
          </p>
        </div>

        {/* Quick Language Filter Bar */}
        <div
          style={{
            padding: '18px',
            backgroundColor: 'var(--nav-bg)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            marginBottom: '24px',
          }}
        >
          <h3 style={{ marginBottom: '12px' }}>Browse by Language</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => navigate(`/?search=${encodeURIComponent(lang)}`)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: '1px solid #7c3aed',
                  background: 'rgba(124, 58, 237, 0.15)',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontWeight: '600',
                }}
              >
                #{lang}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Snippets Grid */}
        <h3 style={{ marginBottom: '14px' }}>✨ Featured Community Snippets</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {posts.slice(0, 4).map((post) => (
            <div
              key={post._id}
              style={{
                padding: '18px',
                backgroundColor: 'var(--nav-bg)',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <strong>@{post.author?.username || 'developer'}</strong>
                <span style={{ fontSize: '0.85rem', opacity: 0.75 }}>
                  #{post.language || 'code'} · ❤️ {post.likes?.length || 0}
                </span>
              </div>
              <p style={{ marginBottom: '10px' }}>{post.content}</p>
              {post.codeSnippet && (
                <pre
                  style={{
                    background: 'rgba(0, 0, 0, 0.35)',
                    padding: '12px',
                    borderRadius: '8px',
                    overflowX: 'auto',
                    fontSize: '0.85rem',
                    marginBottom: '12px',
                  }}
                >
                  <code>{post.codeSnippet}</code>
                </pre>
              )}
              <button
                onClick={() => navigate('/')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#7c3aed',
                  color: '#fff',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                }}
              >
                Interact in Feed
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // FALLBACK FOR ANY OTHER /p/:id ROUTE
  const title = (id || 'Page').replace(/-/g, ' ').toUpperCase();
  return (
    <div style={{ padding: '24px', backgroundColor: 'var(--nav-bg)', borderRadius: '12px', maxWidth: '700px', margin: '24px auto' }}>
      <h2>{title}</h2>
      <p style={{ opacity: 0.8, marginBottom: '16px' }}>
        Explore live developer posts and discussions on the main feed.
      </p>
      <button
        onClick={() => navigate('/')}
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
        Back to Feed
      </button>
    </div>
  );
};

export default GenericPage;