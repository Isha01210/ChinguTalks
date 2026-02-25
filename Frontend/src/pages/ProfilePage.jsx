import { useState, useEffect } from 'react';
import { getUserProfile, updateUserProfile } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { GENRES, MOODS } from '../utils/helpers';

const ProfilePage = () => {
  const { user, login } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: '', preferredGenres: [], mood: 'neutral' });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user) return;
    getUserProfile().then(r => {
      setProfile(r.data);
      setForm({ name: r.data.name, preferredGenres: r.data.preferredGenres || [], mood: r.data.mood || 'neutral' });
    }).catch(() => {});
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await updateUserProfile(form);
      setProfile(data);
      login({ ...user, ...data });
      setEditMode(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch (e) {} finally { setSaving(false); }
  };

  const toggleGenre = (g) => {
    setForm(prev => ({
      ...prev,
      preferredGenres: prev.preferredGenres.includes(g)
        ? prev.preferredGenres.filter(x => x !== g)
        : [...prev.preferredGenres, g]
    }));
  };

  if (!user) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
      <p style={{ color: 'rgba(255,255,255,0.4)' }}>Please log in first.</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '6rem 1.5rem 3rem', position: 'relative', zIndex: 1 }}>
      {/* Avatar section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255,105,180,0.12), rgba(255,69,0,0.08))',
        border: '1px solid rgba(255,105,180,0.2)', borderRadius: 24, padding: '2rem',
        marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: 20
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'linear-gradient(135deg, #FF69B4, #FF4500)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem', fontWeight: 800, color: '#fff',
          boxShadow: '0 0 30px rgba(255,105,180,0.5)',
          flexShrink: 0
        }}>
          {user.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 style={{
            fontFamily: '"Playfair Display", serif', fontSize: '1.8rem', fontWeight: 700,
            background: 'linear-gradient(135deg, #FFD700, #FF69B4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            {profile?.name}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>{user.email}</p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', marginTop: 4 }}>
            Member since {profile ? new Date(profile.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '—'}
          </p>
        </div>
      </div>

      {success && (
        <div style={{
          background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.3)',
          borderRadius: 10, padding: '10px 16px', marginBottom: '1.25rem',
          color: '#FFD700', fontSize: '0.875rem'
        }}>✅ Profile updated successfully!</div>
      )}

      {/* Edit Form */}
      <div className="glass-card" style={{ borderRadius: 20, padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.2rem', color: '#fff' }}>
            Profile Settings
          </h2>
          <button onClick={() => setEditMode(!editMode)} style={{
            padding: '7px 18px', borderRadius: 10, cursor: 'pointer',
            background: editMode ? 'rgba(255,69,0,0.2)' : 'rgba(255,105,180,0.15)',
            border: '1px solid rgba(255,105,180,0.25)', color: '#FF8FAB', fontSize: '0.85rem'
          }}>
            {editMode ? 'Cancel' : '✏️ Edit'}
          </button>
        </div>

        {/* Name */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', marginBottom: 6, fontWeight: 500 }}>
            Display Name
          </label>
          <input
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            disabled={!editMode}
            className="glitter-input"
            style={{ width: '100%', padding: '11px 14px', borderRadius: 10, fontSize: '0.9rem', opacity: editMode ? 1 : 0.6 }}
          />
        </div>

        {/* Mood */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', marginBottom: 8, fontWeight: 500 }}>
            Current Mood
          </label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {MOODS.map(m => {
              const active = form.mood === m.label.toLowerCase();
              return (
                <button key={m.label} type="button" disabled={!editMode}
                  onClick={() => setForm({ ...form, mood: m.label.toLowerCase() })}
                  style={{
                    padding: '6px 14px', borderRadius: 20, cursor: editMode ? 'pointer' : 'default',
                    background: active ? 'rgba(255,105,180,0.2)' : 'rgba(255,105,180,0.05)',
                    border: active ? '1px solid rgba(255,105,180,0.5)' : '1px solid rgba(255,105,180,0.1)',
                    color: active ? '#FF8FAB' : 'rgba(255,255,255,0.4)', fontSize: '0.8rem',
                    opacity: editMode ? 1 : 0.6
                  }}>
                  {m.emoji} {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Preferred Genres */}
        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', marginBottom: 8, fontWeight: 500 }}>
            Preferred Genres
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {GENRES.map(g => {
              const selected = form.preferredGenres.includes(g);
              return (
                <button key={g} type="button" disabled={!editMode}
                  onClick={() => editMode && toggleGenre(g)}
                  style={{
                    padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem',
                    cursor: editMode ? 'pointer' : 'default', fontWeight: 500,
                    background: selected ? 'linear-gradient(135deg, #FF69B4, #FF4500)' : 'rgba(255,105,180,0.08)',
                    border: selected ? '1px solid rgba(255,105,180,0.5)' : '1px solid rgba(255,105,180,0.15)',
                    color: selected ? '#fff' : 'rgba(255,255,255,0.5)',
                    boxShadow: selected ? '0 0 10px rgba(255,105,180,0.25)' : 'none',
                    opacity: editMode ? 1 : (selected ? 1 : 0.5)
                  }}>
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        {editMode && (
          <button onClick={handleSave} disabled={saving} className="btn-glow" style={{
            padding: '12px 28px', borderRadius: 12, border: 'none',
            color: '#fff', fontWeight: 700, cursor: saving ? 'not-allowed' : 'pointer',
            opacity: saving ? 0.7 : 1
          }}>
            {saving ? 'Saving...' : '✨ Save Changes'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;