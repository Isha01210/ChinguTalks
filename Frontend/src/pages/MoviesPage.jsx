import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getTrendingMovies, searchMovies, getMoviesByGenre } from '../services/api';
import MediaCard from '../components/MediaCard';
import LoadingShimmer from '../components/LoadingShimmer';
import SectionTitle from '../components/SectionTitle';
import SearchBar from '../components/SearchBar';
import { GENRES } from '../utils/helpers';

const MoviesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeGenre, setActiveGenre] = useState(searchParams.get('genre') || 'All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  const fetchMovies = async () => {
    setLoading(true);
    try {
      let data;
      if (searchQuery) {
        const res = await searchMovies(searchQuery);
        data = res.data;
      } else if (activeGenre !== 'All') {
        const res = await getMoviesByGenre(activeGenre);
        data = res.data;
      } else {
        const res = await getTrendingMovies();
        data = res.data;
      }
      setMovies(data);
    } catch (e) {
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMovies(); }, [activeGenre, searchQuery]);

  const handleSearch = (q) => {
    setSearchQuery(q);
    setActiveGenre('All');
  };

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '6rem 1.5rem 3rem', position: 'relative', zIndex: 1 }}>
      <SectionTitle icon="🎬" title="Movies" subtitle="Explore, discover, and get recommendations" />

      {/* Search */}
      <div style={{ marginBottom: '1.75rem' }}>
        <SearchBar onSearch={handleSearch} placeholder="Search movies..." />
      </div>

      {/* Genre filters */}
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {['All', ...GENRES].map(g => {
          const active = g === activeGenre && !searchQuery;
          return (
            <button key={g} onClick={() => { setActiveGenre(g); setSearchQuery(''); }}
              style={{
                padding: '7px 16px', borderRadius: 20, fontSize: '0.82rem',
                cursor: 'pointer', fontWeight: 500, transition: 'all 0.2s',
                background: active ? 'linear-gradient(135deg, #FF69B4, #FF4500)' : 'rgba(255,105,180,0.08)',
                border: active ? '1px solid rgba(255,105,180,0.5)' : '1px solid rgba(255,105,180,0.15)',
                color: active ? '#fff' : 'rgba(255,255,255,0.55)',
                boxShadow: active ? '0 0 15px rgba(255,105,180,0.3)' : 'none',
              }}>
              {g}
            </button>
          );
        })}
      </div>

      {searchQuery && (
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
          Results for: <span style={{ color: '#FF8FAB' }}>"{searchQuery}"</span>
          <button onClick={() => setSearchQuery('')} style={{
            marginLeft: 8, background: 'none', border: 'none', color: '#FF6B6B',
            cursor: 'pointer', fontSize: '0.85rem'
          }}>✕ Clear</button>
        </p>
      )}

      {loading ? (
        <div>
          <LoadingShimmer count={8} />
        </div>
      ) : movies.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.35)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎬</div>
          <p>No movies found. Try a different search.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem' }}>
          {movies.map(movie => <MediaCard key={movie.id} item={movie} type="movie" />)}
        </div>
      )}
    </div>
  );
};

export default MoviesPage;