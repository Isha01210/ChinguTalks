import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieById } from '../services/api';
import { logInteraction } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { TMDB_IMG_LG, getMoviePoster } from '../utils/helpers';
import MediaCard from '../components/MediaCard';
import SectionTitle from '../components/SectionTitle';

const MovieDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    setLoading(true);
    getMovieById(id)
      .then(r => setMovie(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
    if (user) logInteraction({ itemId: String(id), type: 'movie', interactionType: 'view' }).catch(() => {});
  }, [id]);

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>
        <div style={{ fontSize: 40, marginBottom: 12, animation: 'sparkle 1.5s infinite' }}>✨</div>
        Loading...
      </div>
    </div>
  );

  if (!movie) return null;

  const backdropUrl = movie.backdrop_path
    ? `${TMDB_IMG_LG}${movie.backdrop_path}`
    : getMoviePoster(movie.poster_path);

  const handleRate = (r) => {
    setUserRating(r);
    if (user) logInteraction({ itemId: String(id), type: 'movie', interactionType: 'rate', rating: r }).catch(() => {});
  };

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* Hero backdrop */}
      <div style={{
        position: 'relative', height: 480, overflow: 'hidden',
        marginTop: 64
      }}>
        <img src={backdropUrl} alt={movie.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(13,6,8,0.3) 0%, rgba(13,6,8,0.95) 100%)'
        }} />

        {/* Title overlay */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '2rem 4rem 2.5rem',
          display: 'flex', alignItems: 'flex-end', gap: '2rem'
        }}>
          <img src={getMoviePoster(movie.poster_path)} alt={movie.title}
            style={{ width: 140, borderRadius: 12, boxShadow: '0 12px 40px rgba(255,69,0,0.3)', flexShrink: 0 }} />
          <div>
            <h1 style={{
              fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 900, color: '#fff', marginBottom: 8, lineHeight: 1.15
            }}>{movie.title}</h1>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 12 }}>
              {movie.genres?.map(g => (
                <span key={g.id} style={{
                  padding: '3px 12px', borderRadius: 16, fontSize: '0.75rem',
                  background: 'rgba(255,105,180,0.2)', border: '1px solid rgba(255,105,180,0.3)',
                  color: '#FF8FAB'
                }}>{g.name}</span>
              ))}
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                {movie.release_date?.split('-')[0]}
              </span>
              {movie.vote_average && (
                <span style={{ color: '#FFD700', fontSize: '0.9rem' }}>
                  ⭐ {movie.vote_average?.toFixed(1)}
                </span>
              )}
              {movie.runtime && (
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
                  🕐 {movie.runtime} min
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '2rem 1.5rem 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem' }}>
          <div>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', marginBottom: 10 }}>
              Overview
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              {movie.overview}
            </p>

            {/* Cast */}
            {movie.credits?.cast?.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', marginBottom: 10, fontWeight: 600 }}>TOP CAST</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {movie.credits.cast.slice(0, 8).map(actor => (
                    <span key={actor.id} style={{
                      padding: '4px 12px', borderRadius: 12, fontSize: '0.8rem',
                      background: 'rgba(255,105,180,0.08)', border: '1px solid rgba(255,105,180,0.15)',
                      color: 'rgba(255,255,255,0.6)'
                    }}>{actor.name}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action panel */}
          <div style={{
            background: 'rgba(255,20,60,0.05)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,105,180,0.15)', borderRadius: 16,
            padding: '1.5rem', minWidth: 220, alignSelf: 'start', textAlign: 'center'
          }}>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginBottom: 12 }}>Your Rating</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: '1.5rem' }}>
              {[1,2,3,4,5].map(s => (
                <button key={s} onClick={() => handleRate(s)} style={{
                  background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.4rem',
                  color: s <= userRating ? '#FFD700' : 'rgba(255,215,0,0.2)',
                  filter: s <= userRating ? 'drop-shadow(0 0 4px #FFB347)' : 'none',
                  transition: 'all 0.2s'
                }}>★</button>
              ))}
            </div>
            <button
              onClick={() => { setLiked(!liked); if (user) logInteraction({ itemId: String(id), type: 'movie', interactionType: 'like' }).catch(()=>{}); }}
              style={{
                width: '100%', padding: '10px', borderRadius: 10,
                background: liked ? 'rgba(255,69,0,0.3)' : 'rgba(255,105,180,0.1)',
                border: '1px solid rgba(255,105,180,0.25)',
                color: '#fff', cursor: 'pointer', marginBottom: 10, fontSize: '0.9rem'
              }}>
              {liked ? '❤️ Liked!' : '🤍 Like'}
            </button>
          </div>
        </div>

        {/* Similar movies */}
        {movie.similar?.results?.length > 0 && (
          <section style={{ marginTop: '2.5rem' }}>
            <SectionTitle icon="🎬" title="Similar Movies" />
            <div className="scroll-row">
              {movie.similar.results.slice(0, 10).map(m => <MediaCard key={m.id} item={m} type="movie" />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MovieDetailPage;