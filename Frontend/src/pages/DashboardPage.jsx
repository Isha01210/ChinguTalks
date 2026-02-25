import { useState, useEffect } from 'react';
import { getUserAnalytics, getHistory } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  RadialBarChart, RadialBar, PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import SectionTitle from '../components/SectionTitle';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/helpers';

const COLORS = ['#FF69B4', '#FFB347', '#FF4500', '#FFD700', '#FF8FAB'];

const StatCard = ({ icon, label, value, color }) => (
  <div style={{
    background: 'rgba(255,20,60,0.05)', backdropFilter: 'blur(16px)',
    border: '1px solid rgba(255,105,180,0.15)', borderRadius: 16,
    padding: '1.5rem', textAlign: 'center',
  }}>
    <div style={{ fontSize: '2rem', marginBottom: 8 }}>{icon}</div>
    <div style={{
      fontSize: '2.5rem', fontWeight: 800, fontFamily: '"Playfair Display", serif',
      background: `linear-gradient(135deg, ${color}, #FFD700)`,
      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
    }}>{value}</div>
    <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', marginTop: 4 }}>{label}</div>
  </div>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([getUserAnalytics(), getHistory()])
      .then(([a, h]) => {
        setAnalytics(a.data);
        setHistory(h.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>📊</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>Sign in to view your dashboard</p>
        <Link to="/login" className="btn-glow" style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 12, color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
          Sign In
        </Link>
      </div>
    </div>
  );

  const pieData = analytics ? [
    { name: 'Movies', value: analytics.movieViews },
    { name: 'Books', value: analytics.bookViews },
    { name: 'Liked', value: analytics.likes },
    { name: 'Rated', value: analytics.ratings },
  ] : [];

  const barData = analytics ? [
    { name: 'Movies', views: analytics.movieViews, fill: '#FF69B4' },
    { name: 'Books', views: analytics.bookViews, fill: '#FFB347' },
    { name: 'Likes', views: analytics.likes, fill: '#FF4500' },
    { name: 'Ratings', views: analytics.ratings, fill: '#FFD700' },
  ] : [];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '6rem 1.5rem 3rem', position: 'relative', zIndex: 1 }}>
      <SectionTitle icon="📊" title="Your Dashboard" subtitle="Your journey through stories & cinema" />

      {loading ? (
        <div style={{ color: 'rgba(255,255,255,0.4)', padding: '2rem' }}>Loading your analytics...</div>
      ) : (
        <>
          {/* Stat Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
            <StatCard icon="🎬" label="Movies Viewed" value={analytics?.movieViews || 0} color="#FF69B4" />
            <StatCard icon="📚" label="Books Viewed" value={analytics?.bookViews || 0} color="#FFB347" />
            <StatCard icon="❤️" label="Total Likes" value={analytics?.likes || 0} color="#FF4500" />
            <StatCard icon="⭐" label="Items Rated" value={analytics?.ratings || 0} color="#FFD700" />
            <StatCard icon="🌟" label="Avg Rating" value={analytics?.avgRating || '—'} color="#FF8FAB" />
          </div>

          {/* Charts */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
            {/* Pie */}
            <div className="glass-card" style={{ borderRadius: 20, padding: '1.5rem' }}>
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>
                Activity Breakdown
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1a0010', border: '1px solid rgba(255,105,180,0.2)', borderRadius: 8, color: '#fff' }} />
                  <Legend formatter={(v) => <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar */}
            <div className="glass-card" style={{ borderRadius: 20, padding: '1.5rem' }}>
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>
                Engagement Overview
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={barData}>
                  <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#1a0010', border: '1px solid rgba(255,105,180,0.2)', borderRadius: 8, color: '#fff' }} />
                  <Bar dataKey="views" radius={[6, 6, 0, 0]}>
                    {barData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Activity History */}
          <div className="glass-card" style={{ borderRadius: 20, padding: '1.5rem' }}>
            <h3 style={{
              fontFamily: '"Playfair Display", serif', fontSize: '1.1rem', fontWeight: 700,
              background: 'linear-gradient(135deg, #FFD700, #FF69B4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              marginBottom: '1.25rem'
            }}>
              Recent Activity
            </h3>
            {history.length === 0 ? (
              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.875rem' }}>
                No activity yet. Start exploring!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {history.slice(0, 10).map(item => (
                  <div key={item._id} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px 14px', borderRadius: 10,
                    background: 'rgba(255,105,180,0.05)', border: '1px solid rgba(255,105,180,0.1)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span>{item.type === 'movie' ? '🎬' : '📚'}</span>
                      <div>
                        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                          {item.type} — {item.itemId}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{
                        padding: '2px 10px', borderRadius: 8, fontSize: '0.7rem',
                        background: item.interactionType === 'like' ? 'rgba(255,69,0,0.2)'
                          : item.interactionType === 'rate' ? 'rgba(255,215,0,0.15)'
                          : 'rgba(255,105,180,0.1)',
                        border: '1px solid rgba(255,105,180,0.2)',
                        color: '#FF8FAB'
                      }}>
                        {item.interactionType === 'like' ? '❤️' : item.interactionType === 'rate' ? '⭐' : '👁️'} {item.interactionType}
                        {item.rating ? ` (${item.rating}/5)` : ''}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>
                        {formatDate(item.timestamp)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;