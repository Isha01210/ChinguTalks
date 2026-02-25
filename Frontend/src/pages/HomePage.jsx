import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTrendingMovies, getTrendingBooks } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MediaCard from '../components/MediaCard';
import LoadingShimmer from '../components/LoadingShimmer';
import SectionTitle from '../components/SectionTitle';
import SearchBar from '../components/SearchBar';
import { useNavigate } from 'react-router-dom';
import { MOODS } from '../utils/helpers';

const FloatingParticle = ({ style }) => (
  <div style={{
    position: 'absolute', borderRadius: '50%', pointerEvents: 'none',
    animation: `float-particle ${style.duration}s ${style.delay}s linear infinite`,
    ...style
  }} />
);

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingBooks, setTrendingBooks] = useState([]);
  const [loadingMovies, setLoadingMovies] = useState(true);
  const [loadingBooks, setLoadingBooks] = useState(true);

  useEffect(() => {
    getTrendingMovies()
      .then(r => setTrendingMovies(r.data.slice(0, 12)))
      .catch(() => {})
      .finally(() => setLoadingMovies(false));

    getTrendingBooks()
      .then(r => setTrendingBooks(r.data.slice(0, 12)))
      .catch(() => {})
      .finally(() => setLoadingBooks(false));
  }, []);

  const particles = Array(12).fill(0).map((_, i) => ({
    width: Math.random() * 6 + 2,
    height: Math.random() * 6 + 2,
    left: `${Math.random() * 100}%`,
    bottom: '-10px',
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 8,
    background: ['#FF69B4', '#FFD700', '#FF4500', '#FFB347', '#FF8FAB'][Math.floor(Math.random() * 5)],
    opacity: 0.5,
  }));

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* HERO */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '7rem 1.5rem 4rem', position: 'relative', overflow: 'hidden',
      }}>
        {/* Glitter particles */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {particles.map((p, i) => <FloatingParticle key={i} style={p} />)}
        </div>

        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
          width: 600, height: 400, borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(255,105,180,0.12) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: 800, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,105,180,0.1)', border: '1px solid rgba(255,105,180,0.25)',
            borderRadius: 20, padding: '6px 16px', marginBottom: '1.5rem',
            fontSize: '0.8rem', color: '#FF8FAB'
          }}>
            <span style={{ animation: 'sparkle 1.5s ease-in-out infinite' }}>✨</span>
            AI-Powered Recommendations
            <span style={{ animation: 'sparkle 1.5s 0.5s ease-in-out infinite' }}>✨</span>
          </div>

          <h1 style={{
            fontFamily: '"Playfair Display", serif',
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            fontWeight: 900, lineHeight: 1.1, marginBottom: '1.25rem',
          }}>
            <span style={{
              background: 'linear-gradient(135deg, #FFD700 0%, #FFB347 25%, #FF6B6B 55%, #FF69B4 80%, #FFD700 100%)',
              backgroundSize: '200% 200%',
              animation: 'gradient-shift 4s ease infinite',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Your Universe of
            </span>
            <br />
            <span style={{ color: '#fff' }}>Stories & Cinema</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(255,255,255,0.55)', marginBottom: '2.5rem',
            lineHeight: 1.7, maxWidth: 560, margin: '0 auto 2.5rem'
          }}>
            Discover movies and books handpicked by our hybrid AI — because great stories find the right people.
          </p>

          {/* Search */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
            <SearchBar onSearch={(q) => navigate(`/movies?search=${q}`)} placeholder="Search for any movie or book..." />
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {!user ? (
              <>
                <Link to="/register" className="btn-glow" style={{
                  padding: '14px 32px', borderRadius: 12, textDecoration: 'none',
                  color: '#fff', fontWeight: 700, fontSize: '1rem', border: 'none'
                }}>
                  Start Exploring ✨
                </Link>
                <Link to="/movies" style={{
                  padding: '14px 32px', borderRadius: 12, textDecoration: 'none',
                  background: 'rgba(255,105,180,0.1)',
                  border: '1px solid rgba(255,105,180,0.3)',
                  color: '#fff', fontWeight: 500, fontSize: '1rem'
                }}>
                  Browse Trending
                </Link>
              </>
            ) : (
              <Link to="/recommendations" className="btn-glow" style={{
                padding: '14px 32px', borderRadius: 12, textDecoration: 'none',
                color: '#fff', fontWeight: 700, fontSize: '1rem', border: 'none'
              }}>
                🎯 My Recommendations
              </Link>
            )}
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem 4rem' }}>
        {/* Mood Selector */}
        <section style={{ marginBottom: '3rem' }}>
          <SectionTitle icon="🎭" title="How Are You Feeling?" subtitle="Pick a mood and we'll find the perfect match" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {MOODS.map(mood => (
              <button key={mood.label}
                onClick={() => navigate(`/movies?genre=${mood.genres[0]}`)}
                style={{
                  padding: '10px 20px', borderRadius: 24,
                  background: 'rgba(255,105,180,0.08)',
                  border: '1px solid rgba(255,105,180,0.2)',
                  color: '#fff', cursor: 'pointer', fontSize: '0.875rem',
                  transition: 'all 0.25s ease', display: 'flex', alignItems: 'center', gap: 6
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,105,180,0.25), rgba(255,69,0,0.2))';
                  e.currentTarget.style.borderColor = 'rgba(255,105,180,0.5)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(255,69,0,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,105,180,0.08)';
                  e.currentTarget.style.borderColor = 'rgba(255,105,180,0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                <span style={{ fontSize: '1.2rem' }}>{mood.emoji}</span>
                {mood.label}
              </button>
            ))}
          </div>
        </section>

        {/* Trending Movies */}
        <section style={{ marginBottom: '3rem' }}>
          <SectionTitle
            icon="🎬" title="Trending Movies"
            subtitle="Most watched this week"
            action={<Link to="/movies" style={{ color: '#FF8FAB', textDecoration: 'none', fontSize: '0.85rem' }}>See all →</Link>}
          />
          {loadingMovies ? <LoadingShimmer count={6} /> : (
            <div className="scroll-row">
              {trendingMovies.map(movie => <MediaCard key={movie.id} item={movie} type="movie" />)}
            </div>
          )}
        </section>

        {/* Trending Books */}
        <section style={{ marginBottom: '3rem' }}>
          <SectionTitle
            icon="📚" title="Trending Books"
            subtitle="Bestsellers this season"
            action={<Link to="/books" style={{ color: '#FF8FAB', textDecoration: 'none', fontSize: '0.85rem' }}>See all →</Link>}
          />
          {loadingBooks ? <LoadingShimmer count={6} /> : (
            <div className="scroll-row">
              {trendingBooks.map(book => <MediaCard key={book.id} item={book} type="book" />)}
            </div>
          )}
        </section>

        {/* Feature Cards */}
        <section>
          <SectionTitle icon="⚡" title="Why ChinguTalks?" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {[
              { icon: '🧠', title: 'Hybrid AI Engine', desc: 'Content-based + collaborative filtering for spot-on recommendations' },
              { icon: '🎯', title: 'Personalised For You', desc: 'Learns your taste and gets better with every interaction' },
              { icon: '🌙', title: 'Mood-Based Picks', desc: 'Whether you need a laugh or a cry, we know what to suggest' },
              { icon: '⭐', title: 'Rate & Discover', desc: 'Rate what you love and unlock deeper recommendations' },
            ].map(f => (
              <div key={f.title} className="glass-card" style={{ padding: '1.5rem', borderRadius: 16 }}>
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>{f.icon}</div>
                <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 6 }}>
                  {f.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;