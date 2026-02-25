export const TMDB_IMG = 'https://image.tmdb.org/t/p/w500';
export const TMDB_IMG_LG = 'https://image.tmdb.org/t/p/w1280';

export const getMoviePoster = (path) =>
  path ? `${TMDB_IMG}${path}` : 'https://via.placeholder.com/300x450/1a0010/FF69B4?text=No+Image';

export const getBookCover = (item) =>
  item?.volumeInfo?.imageLinks?.thumbnail || 'https://via.placeholder.com/200x300/1a0010/FF69B4?text=No+Cover';

export const formatDate = (date) => new Date(date).toLocaleDateString('en-IN', {
  year: 'numeric', month: 'short', day: 'numeric'
});

export const truncate = (str, n = 120) =>
  str && str.length > n ? str.substring(0, n) + '...' : str;

export const GENRES = ['Action', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi', 'Thriller', 'Animation', 'Fantasy', 'Mystery'];

export const MOODS = [
  { label: 'Happy', emoji: '😊', genres: ['Comedy', 'Animation'] },
  { label: 'Romantic', emoji: '💕', genres: ['Romance', 'Drama'] },
  { label: 'Thrilled', emoji: '😱', genres: ['Thriller', 'Horror'] },
  { label: 'Adventurous', emoji: '⚡', genres: ['Action', 'Sci-Fi'] },
  { label: 'Thoughtful', emoji: '🌙', genres: ['Drama', 'Mystery'] },
  { label: 'Magical', emoji: '✨', genres: ['Fantasy', 'Animation'] },
];