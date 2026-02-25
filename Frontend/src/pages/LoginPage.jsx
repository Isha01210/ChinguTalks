import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await loginUser(form);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '5rem 1rem', position: 'relative', zIndex: 1
    }}>
      {/* Decorative orbs */}
      <div style={{
        position: 'absolute', top: '15%', left: '10%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,105,180,0.15), transparent 70%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '10%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,69,0,0.12), transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{
        width: '100%', maxWidth: 420,
        background: 'rgba(255,20,60,0.05)',
        backdropFilter: 'blur(30px)',
        border: '1px solid rgba(255,105,180,0.2)',
        borderRadius: 24,
        padding: '2.5rem',
        boxShadow: '0 24px 60px rgba(255,69,0,0.15), inset 0 1px 0 rgba(255,215,0,0.08)',
        position: 'relative', zIndex: 1
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>✨</div>
          <h1 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '2rem', fontWeight: 900,
            background: 'linear-gradient(135deg, #FFD700, #FFB347, #FF6B6B, #FF69B4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            marginBottom: 6
          }}>
            Welcome Back
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>
            Your personalized universe awaits
          </p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(255,69,0,0.15)', border: '1px solid rgba(255,69,0,0.3)',
            borderRadius: 10, padding: '10px 14px', marginBottom: '1.25rem',
            color: '#FF8FAB', fontSize: '0.85rem'
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: 6, fontWeight: 500 }}>
              Email Address
            </label>
            <input
              type="email" value={form.email} required
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="glitter-input"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, fontSize: '0.9rem' }}
            />
          </div>

          <div style={{ marginBottom: '1.75rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: 6, fontWeight: 500 }}>
              Password
            </label>
            <input
              type="password" value={form.password} required
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="glitter-input"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, fontSize: '0.9rem' }}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-glow" style={{
            width: '100%', padding: '13px', borderRadius: 12,
            border: 'none', color: '#fff', fontWeight: 700,
            fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1, letterSpacing: '0.03em'
          }}>
            {loading ? '✨ Signing in...' : '✨ Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{
            background: 'linear-gradient(135deg, #FFD700, #FF69B4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            fontWeight: 600, textDecoration: 'none'
          }}>
            Create one ✨
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;