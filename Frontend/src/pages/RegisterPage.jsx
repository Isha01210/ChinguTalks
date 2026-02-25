import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { GENRES } from '../utils/helpers';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', preferredGenres: [] });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const toggleGenre = (genre) => {
    setForm(prev => ({
      ...prev,
      preferredGenres: prev.preferredGenres.includes(genre)
        ? prev.preferredGenres.filter(g => g !== genre)
        : [...prev.preferredGenres, genre]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.preferredGenres.length < 2) {
      setError('Please select at least 2 genres');
      return;
    }
    setLoading(true);
    try {
      const { data } = await registerUser(form);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '5rem 1rem', position: 'relative', zIndex: 1
    }}>
      <div style={{
        position: 'absolute', top: '10%', right: '15%',
        width: 250, height: 250, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,215,0,0.1), transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        width: '100%', maxWidth: 480,
        background: 'rgba(255,20,60,0.05)', backdropFilter: 'blur(30px)',
        border: '1px solid rgba(255,105,180,0.2)', borderRadius: 24,
        padding: '2.5rem',
        boxShadow: '0 24px 60px rgba(255,69,0,0.15), inset 0 1px 0 rgba(255,215,0,0.08)',
        position: 'relative', zIndex: 1
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>🎬</div>
          <h1 style={{
            fontFamily: '"Playfair Display", serif', fontSize: '1.8rem', fontWeight: 900,
            background: 'linear-gradient(135deg, #FFD700, #FFB347, #FF6B6B, #FF69B4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            marginBottom: 6
          }}>
            Join ChinguTalks
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>
            Discover movies & books curated just for you
          </p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(255,69,0,0.15)', border: '1px solid rgba(255,69,0,0.3)',
            borderRadius: 10, padding: '10px 14px', marginBottom: '1.25rem',
            color: '#FF8FAB', fontSize: '0.85rem'
          }}>⚠️ {error}</div>
        )}

        <form onSubmit={handleSubmit}>
          {[
            { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
            { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
            { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
          ].map(({ key, label, type, placeholder }) => (
            <div key={key} style={{ marginBottom: '1.1rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: 5, fontWeight: 500 }}>
                {label}
              </label>
              <input
                type={type} value={form[key]} required
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                placeholder={placeholder}
                className="glitter-input"
                style={{ width: '100%', padding: '11px 14px', borderRadius: 10, fontSize: '0.9rem' }}
              />
            </div>
          ))}

          {/* Genre Selection */}
          <div style={{ marginBottom: '1.75rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: 8, fontWeight: 500 }}>
              Favourite Genres (pick at least 2) ✨
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {GENRES.map(genre => {
                const selected = form.preferredGenres.includes(genre);
                return (
                  <button key={genre} type="button" onClick={() => toggleGenre(genre)}
                    style={{
                      padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem',
                      cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s',
                      background: selected ? 'linear-gradient(135deg, #FF69B4, #FF4500)' : 'rgba(255,105,180,0.08)',
                      border: selected ? '1px solid rgba(255,105,180,0.6)' : '1px solid rgba(255,105,180,0.2)',
                      color: selected ? '#fff' : 'rgba(255,255,255,0.6)',
                      boxShadow: selected ? '0 0 12px rgba(255,105,180,0.35)' : 'none',
                    }}>
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-glow" style={{
            width: '100%', padding: '13px', borderRadius: 12, border: 'none',
            color: '#fff', fontWeight: 700, fontSize: '0.95rem',
            cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1
          }}>
            {loading ? '✨ Creating your world...' : '✨ Start Exploring'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{
            background: 'linear-gradient(135deg, #FFD700, #FF69B4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            fontWeight: 600, textDecoration: 'none'
          }}>Sign in ✨</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;