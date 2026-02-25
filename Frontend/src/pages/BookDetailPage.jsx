import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getBookById, logInteraction } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { getBookCover } from '../utils/helpers';

const BookDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    getBookById(id).then(r => setBook(r.data)).catch(() => {}).finally(() => setLoading(false));
    if (user) logInteraction({ itemId: String(id), type: 'book', interactionType: 'view' }).catch(() => {});
  }, [id]);

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>📚</div>Loading...
      </div>
    </div>
  );
  if (!book) return null;

  const info = book.volumeInfo || {};
  const cover = getBookCover(book);
  const handleRate = (r) => {
    setUserRating(r);
    if (user) logInteraction({ itemId: String(id), type: 'book', interactionType: 'rate', rating: r }).catch(() => {});
  };

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* Banner */}
      <div style={{
        height: 280, marginTop: 64, position: 'relative',
        background: 'linear-gradient(135deg, rgba(255,105,180,0.15), rgba(255,69,0,0.1))',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 0%, rgba(13,6,8,0.95) 100%)' }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '1.5rem 4rem 2rem',
          display: 'flex', alignItems: 'flex-end', gap: '2rem'
        }}>
          <img src={cover} alt={info.title} style={{ width: 120, borderRadius: 10, boxShadow: '0 12px 35px rgba(255,69,0,0.3)', flexShrink: 0 }}
            onError={e => e.target.src = 'https://via.placeholder.com/120x180/1a0010/FF69B4?text=Book'} />
          <div>
            <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 900, color: '#fff', marginBottom: 6 }}>
              {info.title}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 8 }}>
              by {info.authors?.join(', ') || 'Unknown Author'}
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {info.categories?.map(c => (
                <span key={c} style={{ padding: '3px 10px', borderRadius: 12, fontSize: '0.75rem', background: 'rgba(255,105,180,0.15)', border: '1px solid rgba(255,105,180,0.25)', color: '#FF8FAB' }}>{c}</span>
              ))}
              {info.publishedDate && <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{info.publishedDate?.split('-')[0]}</span>}
              {info.pageCount && <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>📖 {info.pageCount} pages</span>}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '2rem 1.5rem 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem' }}>
          <div>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', marginBottom: 10 }}>Description</h2>
            <div
              style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.85, fontSize: '0.95rem' }}
              dangerouslySetInnerHTML={{ __html: info.description || '<p>No description available.</p>' }}
            />
            {info.previewLink && (
              <a href={info.previewLink} target="_blank" rel="noreferrer" className="btn-glow" style={{
                display: 'inline-block', marginTop: '1.5rem', padding: '10px 24px',
                borderRadius: 10, color: '#fff', fontWeight: 600, textDecoration: 'none', fontSize: '0.875rem'
              }}>
                📖 Preview on Google Books
              </a>
            )}
          </div>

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
                }}>★</button>
              ))}
            </div>
            <button onClick={() => { setLiked(!liked); if (user) logInteraction({ itemId: String(id), type: 'book', interactionType: 'like' }).catch(()=>{}); }}
              style={{
                width: '100%', padding: '10px', borderRadius: 10,
                background: liked ? 'rgba(255,69,0,0.3)' : 'rgba(255,105,180,0.1)',
                border: '1px solid rgba(255,105,180,0.25)', color: '#fff', cursor: 'pointer', fontSize: '0.9rem'
              }}>
              {liked ? '❤️ Liked!' : '🤍 Like'}
            </button>

            {info.averageRating && (
              <div style={{ marginTop: '1rem', padding: '10px', borderRadius: 10, background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.15)' }}>
                <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>Google Rating</p>
                <p style={{ color: '#FFD700', fontSize: '1.2rem', fontWeight: 700 }}>⭐ {info.averageRating}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;