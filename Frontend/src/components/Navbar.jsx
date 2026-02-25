import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: 'rgba(13,6,8,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,105,180,0.15)',
      boxShadow: '0 4px 30px rgba(255,69,0,0.1)'
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 28 }}>✨</span>
          <span style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '1.5rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #FFD700, #FFB347, #FF6B6B, #FF69B4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            ChinguTalks
          </span>
        </Link>

        {/* Desktop Nav */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {[
              { path: '/', label: '🏠 Home' },
              { path: '/movies', label: '🎬 Movies' },
              { path: '/books', label: '📚 Books' },
              { path: '/recommendations', label: '🎯 For You' },
              { path: '/dashboard', label: '📊 Dashboard' },
            ].map(({ path, label }) => (
              <Link key={path} to={path} style={{
                padding: '6px 14px',
                borderRadius: 8,
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: isActive(path) ? '#fff' : 'rgba(255,255,255,0.65)',
                background: isActive(path) ? 'linear-gradient(135deg, rgba(255,105,180,0.3), rgba(255,69,0,0.2))' : 'transparent',
                border: isActive(path) ? '1px solid rgba(255,105,180,0.3)' : '1px solid transparent',
                transition: 'all 0.2s ease',
              }}>
                {label}
              </Link>
            ))}
          </div>
        )}

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {user ? (
            <>
              <Link to="/profile" style={{ textDecoration: 'none' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #FF69B4, #FF4500)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.875rem', fontWeight: 700, color: '#fff',
                  boxShadow: '0 0 12px rgba(255,105,180,0.5)',
                  cursor: 'pointer'
                }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
              </Link>
              <button onClick={handleLogout} style={{
                padding: '6px 16px', borderRadius: 8,
                background: 'rgba(255,69,0,0.15)',
                border: '1px solid rgba(255,105,180,0.25)',
                color: 'rgba(255,255,255,0.8)',
                cursor: 'pointer', fontSize: '0.8rem',
                transition: 'all 0.2s ease',
              }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                padding: '6px 16px', borderRadius: 8, textDecoration: 'none',
                border: '1px solid rgba(255,105,180,0.3)',
                color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem',
              }}>Login</Link>
              <Link to="/register" style={{
                padding: '6px 16px', borderRadius: 8, textDecoration: 'none',
                background: 'linear-gradient(135deg, #FF69B4, #FF4500)',
                color: '#fff', fontSize: '0.875rem', fontWeight: 500,
                boxShadow: '0 0 15px rgba(255,105,180,0.4)',
              }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;