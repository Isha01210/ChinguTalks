import { useState, useEffect } from 'react';
import { getMovieRecommendations, getBookRecommendations } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MediaCard from '../components/MediaCard';
import LoadingShimmer from '../components/LoadingShimmer';
import SectionTitle from '../components/SectionTitle';
import { Link } from 'react-router-dom';

const RecommendationsPage = () => {
  const { user } = useAuth();
  const [movies, setMovies] = useState([]);
  const [books, setBooks] = useState([]);
  const [loadingM, setLoadingM] = useState(true);
  const [loadingB, setLoadingB] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!user) return;
    getMovieRecommendations()
      .then(r => setMovies(r.data))
      .catch(() => {})
      .finally(() => setLoadingM(false));

    getBookRecommendations()
      .then(r => setBooks(r.data))
      .catch(() => {})
      .finally(() => setLoadingB(false));
  }, [user]);

  if (!user) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
      <div style={{
        textAlign: 'center',
        background: 'rgba(255,20,60,0.05)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,105,180,0.2)', borderRadius: 24, padding: '3rem 2.5rem',
        maxWidth: 400
      }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🎯</div>
        <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.6rem', color: '#fff', marginBottom: 10 }}>
          Personalised For You
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Sign in to unlock AI-powered recommendations tailored to your taste.
        </p>
        <Link to="/login" className="btn-glow" style={{
          display: 'inline-block', padding: '12px 28px', borderRadius: 12,
          color: '#fff', fontWeight: 700, textDecoration: 'none'
        }}>Sign In ✨</Link>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '6rem 1.5rem 3rem', position: 'relative', zIndex: 1 }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255,105,180,0.12), rgba(255,69,0,0.08))',
        border: '1px solid rgba(255,105,180,0.2)',
        borderRadius: 20, padding: '2rem', marginBottom: '2.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'linear-gradient(135deg, #FF69B4, #FF4500)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem', boxShadow: '0 0 20px rgba(255,105,180,0.4)'
          }}>
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>Curated for</p>
            <h2 style={{
              fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', fontWeight: 700,
              background: 'linear-gradient(135deg, #FFD700, #FF69B4)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>
              {user.name} ✨
            </h2>
            {user.preferredGenres?.length > 0 && (
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                {user.preferredGenres.map(g => (
                  <span key={g} style={{
                    padding: '2px 10px', borderRadius: 10, fontSize: '0.7rem',
                    background: 'rgba(255,105,180,0.15)', border: '1px solid rgba(255,105,180,0.25)',
                    color: '#FF8FAB'
                  }}>{g}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: '2rem' }}>
        {['all', 'movies', 'books'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '8px 20px', borderRadius: 10, cursor: 'pointer',
            fontWeight: 600, fontSize: '0.875rem', transition: 'all 0.2s', border: 'none',
            background: activeTab === tab
              ? 'linear-gradient(135deg, #FF69B4, #FF4500)'
              : 'rgba(255,105,180,0.1)',
            color: activeTab === tab ? '#fff' : 'rgba(255,255,255,0.55)',
            boxShadow: activeTab === tab ? '0 0 15px rgba(255,105,180,0.35)' : 'none'
          }}>
            {tab === 'all' ? '🎯 All' : tab === 'movies' ? '🎬 Movies' : '📚 Books'}
          </button>
        ))}
      </div>

      {/* Movies */}
      {(activeTab === 'all' || activeTab === 'movies') && (
        <section style={{ marginBottom: '3rem' }}>
          <SectionTitle icon="🎬" title="Recommended Movies"
            subtitle="Based on your genre preferences and viewing history" />
          {loadingM ? <LoadingShimmer count={6} /> : (
            movies.length === 0 ? (
              <p style={{ color: 'rgba(255,255,255,0.35)', padding: '2rem 0' }}>
                No recommendations yet — rate some movies to improve suggestions!
              </p>
            ) : (
              <div className="scroll-row">
                {movies.map(m => <MediaCard key={m.id} item={m} type="movie" />)}
              </div>
            )
          )}
        </section>
      )}

      {/* Books */}
      {(activeTab === 'all' || activeTab === 'books') && (
        <section>
          <SectionTitle icon="📚" title="Recommended Books"
            subtitle="Stories that match your reading soul" />
          {loadingB ? <LoadingShimmer count={6} /> : (
            books.length === 0 ? (
              <p style={{ color: 'rgba(255,255,255,0.35)', padding: '2rem 0' }}>
                No book recommendations yet — like some books to get started!
              </p>
            ) : (
              <div className="scroll-row">
                {books.map(b => <MediaCard key={b.id} item={b} type="book" />)}
              </div>
            )
          )}
        </section>
      )}
    </div>
  );
};

export default RecommendationsPage;