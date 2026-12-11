import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Moon, Sun, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import './Navbar.css';

const Navbar = ({ toggleTheme, currentTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const activeUser = user?.user || user;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/');
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" onClick={clearSearch} className="logo">
          &lt;code.connect/&gt;
        </Link>

        <div className="nav-links">
          <Link to="/explore" className="nav-item">
            Explore <ChevronDown size={16} />
          </Link>
          <Link to="/" onClick={clearSearch} className="nav-item">
            Feed <ChevronDown size={16} />
          </Link>
          <Link to="/create" className="nav-item">
            Create Post <ChevronDown size={16} />
          </Link>
        </div>
      </div>

      <div className="nav-center">
        <form className="search-bar" onSubmit={handleSearch}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search code, posts, languages... (Press Enter)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={clearSearch}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                fontSize: '0.9rem',
                padding: '0 4px',
              }}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </form>
      </div>

      <div className="nav-right">
        <button className="theme-toggle" onClick={toggleTheme}>
          {currentTheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {activeUser ? (
          <>
            <Link
              to="/profile"
              className="btn-login"
              style={{ border: 'none', background: 'transparent' }}
            >
              Hi, {activeUser.username}
            </Link>
            <button
              onClick={handleLogout}
              className="btn-signup"
              style={{ fontFamily: 'inherit', fontSize: 'inherit', cursor: 'pointer' }}
            >
              Log Out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-login">Log In</Link>
            <Link to="/signup" className="btn-signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;