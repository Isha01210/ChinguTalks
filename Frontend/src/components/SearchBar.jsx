import { useState } from 'react';

const SearchBar = ({ onSearch, placeholder = 'Search movies & books...' }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, width: '100%', maxWidth: 600 }}>
      <div style={{ flex: 1, position: 'relative' }}>
        <span style={{
          position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
          fontSize: '1rem', opacity: 0.5
        }}>🔍</span>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={placeholder}
          className="glitter-input"
          style={{
            width: '100%', padding: '12px 14px 12px 40px',
            borderRadius: 12, fontSize: '0.9rem',
          }}
        />
      </div>
      <button type="submit" className="btn-glow" style={{
        padding: '12px 24px', borderRadius: 12,
        border: 'none', color: '#fff', fontWeight: 600, fontSize: '0.9rem',
        cursor: 'pointer',
      }}>
        Search
      </button>
    </form>
  );
};

export default SearchBar;