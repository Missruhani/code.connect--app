import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MoreVertical, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = (searchParams.get('search') || '').trim().toLowerCase();

  const { user } = useAuth();
  const currentUserId = user?._id || user?.id || user?.user?._id;

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/posts');
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to load feed');
      }

      setPosts(Array.isArray(data) ? data : data.posts || []);
      setError('');
    } catch (err) {
      setError('Could not load posts. Make sure your backend server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const toggleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const handleLike = async (postId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in first to like or unlike posts!');
      return;
    }

    try {
      let res = await fetch(`http://localhost:5000/api/posts/${postId}/like`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 404 || res.status === 405) {
        res = await fetch(`http://localhost:5000/api/posts/${postId}/like`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }

      const data = await res.json();
      if (!res.ok) return;

      setPosts((prevPosts) =>
        prevPosts.map((post) => {
          if (post._id !== postId) return post;
          if (Array.isArray(data.likes)) {
            return { ...post, likes: data.likes };
          }
          if (data._id && Array.isArray(data.likes)) {
            return data;
          }
          const alreadyLiked = post.likes?.includes(currentUserId);
          const updatedLikes = alreadyLiked
            ? post.likes.filter((id) => id !== currentUserId)
            : [...(post.likes || []), currentUserId];
          return { ...post, likes: updatedLikes };
        })
      );
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  const handleDelete = async (postId) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setPosts((prev) => prev.filter((post) => post._id !== postId));
        setActiveDropdown(null);
      }
    } catch (err) {
      console.error('Error deleting post:', err);
    }
  };

  // Filter posts if a search query or topic filter is active
  const displayedPosts = searchQuery
    ? posts.filter((post) => {
        const contentMatch = (post.content || '').toLowerCase().includes(searchQuery);
        const codeMatch = (post.codeSnippet || '').toLowerCase().includes(searchQuery);
        const langMatch = (post.language || '').toLowerCase().includes(searchQuery);
        const authorMatch = (post.author?.username || '').toLowerCase().includes(searchQuery);
        return contentMatch || codeMatch || langMatch || authorMatch;
      })
    : posts;

  if (loading) {
    return <div className="feed-container"><p>Loading live developer feed...</p></div>;
  }

  if (error) {
    return <div className="feed-container"><p style={{ color: '#ff4d4d' }}>{error}</p></div>;
  }

  return (
    <div className="feed-container">
      {searchQuery && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 16px',
            marginBottom: '16px',
            borderRadius: '10px',
            background: 'rgba(124, 58, 237, 0.15)',
            border: '1px solid #7c3aed',
          }}
        >
          <span>
            Showing results for <strong>"{searchQuery}"</strong> ({displayedPosts.length})
          </span>
          <button
            onClick={() => setSearchParams({})}
            style={{
              padding: '5px 12px',
              borderRadius: '6px',
              border: 'none',
              background: '#7c3aed',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.85rem',
            }}
          >
            Show All Posts
          </button>
        </div>
      )}

      {displayedPosts.length === 0 ? (
        <p>
          {searchQuery
            ? `No posts matched "${searchQuery}". Click "Show All Posts" to reset.`
            : 'No posts yet. Click "Create Post" to share the first snippet!'}
        </p>
      ) : (
        displayedPosts.map((post) => {
          const authorName = post.author?.username || 'Developer';
          const authorId = post.author?._id || post.author;
          const isOwner = currentUserId && String(authorId) === String(currentUserId);
          const likesList = Array.isArray(post.likes) ? post.likes : [];
          const isLiked = currentUserId && likesList.some((id) => String(id) === String(currentUserId));
          const avatarSrc =
            post.author?.avatarUrl ||
            `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(authorName)}`;

          return (
            <div key={post._id} className="post-card">
              <div className="post-header">
                <div className="user-info">
                  <img src={avatarSrc} alt={authorName} className="bitmoji-avatar" />
                  <div>
                    <h4>{authorName}</h4>
                    {post.language && (
                      <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                        #{post.language}
                      </span>
                    )}
                  </div>
                </div>

                {isOwner && (
                  <div className="dropdown-container">
                    <button onClick={() => toggleDropdown(post._id)} className="dots-btn">
                      <MoreVertical size={20} />
                    </button>
                    {activeDropdown === post._id && (
                      <div className="dropdown-menu">
                        <button
                          onClick={() => handleDelete(post._id)}
                          className="delete-text"
                        >
                          Delete Post
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <p className="caption" style={{ whiteSpace: 'pre-line' }}>
                {post.content}
              </p>

              {post.codeSnippet && (
                <pre className="code-snippet">
                  <code>{post.codeSnippet}</code>
                </pre>
              )}

              <div
                className="post-actions"
                style={{
                  marginTop: '12px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <button
                  onClick={() => handleLike(post._id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: isLiked ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255, 255, 255, 0.06)',
                    border: isLiked ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.15)',
                    color: isLiked ? '#ef4444' : 'inherit',
                    padding: '6px 14px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                  }}
                >
                  <Heart
                    size={17}
                    fill={isLiked ? '#ef4444' : 'none'}
                    color={isLiked ? '#ef4444' : 'currentColor'}
                  />
                  <span>{isLiked ? 'Liked' : 'Like'} ({likesList.length})</span>
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Home;