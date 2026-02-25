import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logInteraction } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { getMoviePoster, getBookCover, truncate } from '../utils/helpers';

const StarRating = ({ rating, onRate }) => (
  <div style={{ display: 'flex', gap: 2 }}>
    {[1, 2, 3, 4, 5].map(star => (
      <button key={star} onClick={(e) => { e.stopPropagation(); onRate(star); }}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 1, fontSize: 14 }}>
        <span style={{ color: star <= rating ? '#FFD700' : 'rgba(255,215,0,0.25)', filter: star <= rating ? 'drop-shadow(0 0 3px #FFB347)' : 'none' }}>★</span>
      </button>
    ))}
  </div>
);

const MediaCard = ({ item, type }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [inWatchlist, setInWatchlist] = useState(false);

  const isMovie = type === 'movie';
  const id = isMovie ? item.id : item.id;
  const title = isMovie ? item.title : item.volumeInfo?.title;
  const poster = isMovie ? getMoviePoster(item.poster_path) : getBookCover(item);
  const rating = isMovie ? item.vote_average?.toFixed(1) : item.volumeInfo?.averageRating;
  const overview = isMovie ? item.overview : item.volumeInfo?.description;
  const year = isMovie
    ? item.release_date?.split('-')[0]
    : item.volumeInfo?.publishedDate?.split('-')[0];

  const handleInteraction = async (interactionType, ratingVal) => {
    if (!user) return;
    try {
      await logInteraction({ itemId: String(id), type, interactionType, rating: ratingVal });
    } catch (e) { /* silent */ }
  };

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(!liked);
    handleInteraction('like');
  };

  const handleWatchlist = (e) => {
    e.stopPropagation();
    setInWatchlist(!inWatchlist);
    handleInteraction('watchlist');
  };

  const handleRate = (r) => {
    setUserRating(r);
    handleInteraction('rate', r);
  };

  const handleClick = () => {
    handleInteraction('view');
    navigate(`/${type}/${id}`);
  };

  return (
    <div onClick={handleClick} style={{
      width: 200, flexShrink: 0,
      background: 'rgba(255,20,60,0.05)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,105,180,0.15)',
      borderRadius: 16,
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-6px)';
      e.currentTarget.style.borderColor = 'rgba(255,105,180,0.4)';
      e.currentTarget.style.boxShadow = '0 20px 40px rgba(255,69,0,0.2), 0 0 20px rgba(255,105,180,0.15)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.borderColor = 'rgba(255,105,180,0.15)';
      e.currentTarget.style.boxShadow = 'none';
    }}>
      {/* Poster */}
      <div style={{ position: 'relative', height: 270, overflow: 'hidden' }}>
        <img src={poster} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={e => e.target.src = 'https://via.placeholder.com/200x270/1a0010/FF69B4?text=ChinguTalks'} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(13,6,8,0.95) 0%, rgba(13,6,8,0.3) 50%, transparent 100%)'
        }} />

        {/* Badges */}
        {rating && (
          <div style={{
            position: 'absolute', top: 8, right: 8,
            background: 'rgba(13,6,8,0.8)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,215,0,0.3)',
            borderRadius: 8, padding: '3px 8px',
            fontSize: '0.75rem', fontWeight: 600,
            color: '#FFD700', display: 'flex', alignItems: 'center', gap: 3
          }}>
            ⭐ {rating}
          </div>
        )}

        {/* Year badge */}
        {year && (
          <div style={{
            position: 'absolute', top: 8, left: 8,
            background: 'rgba(255,69,180,0.2)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,105,180,0.3)',
            borderRadius: 6, padding: '2px 7px',
            fontSize: '0.7rem', color: '#FF8FAB'
          }}>
            {year}
          </div>
        )}

        {/* Actions overlay */}
        <div style={{
          position: 'absolute', bottom: 8, right: 8,
          display: 'flex', gap: 6,
        }}>
          <button onClick={handleLike} style={{
            width: 28, height: 28, borderRadius: '50%', border: 'none', cursor: 'pointer',
            background: liked ? 'rgba(255,69,0,0.8)' : 'rgba(13,6,8,0.7)',
            backdropFilter: 'blur(8px)',
            fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s',
          }}>
            {liked ? '❤️' : '🤍'}
          </button>
          <button onClick={handleWatchlist} style={{
            width: 28, height: 28, borderRadius: '50%', border: 'none', cursor: 'pointer',
            background: inWatchlist ? 'rgba(255,215,0,0.3)' : 'rgba(13,6,8,0.7)',
            backdropFilter: 'blur(8px)',
            fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s',
          }}>
            {inWatchlist ? '🔖' : '＋'}
          </button>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px 12px' }}>
        <h3 style={{
          fontFamily: '"Playfair Display", serif',
          fontSize: '0.875rem', fontWeight: 700, color: '#fff',
          lineHeight: 1.3, marginBottom: 6,
          overflow: 'hidden', display: '-webkit-box',
          WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'
        }}>
          {title}
        </h3>
        <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', marginBottom: 8, lineHeight: 1.5 }}>
          {truncate(overview, 60)}
        </p>
        <StarRating rating={userRating} onRate={handleRate} />
      </div>
    </div>
  );
};

export default MediaCard;