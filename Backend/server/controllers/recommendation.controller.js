const User = require('../models/User.model');
const Interaction = require('../models/Interaction.model');
const axios = require('axios');

const TMDB_BASE = 'https://api.themoviedb.org/3';
const GB_BASE = 'https://www.googleapis.com/books/v1';

// Content score based on genre match
const contentScore = (itemGenres = [], userGenres = []) => {
  const matches = itemGenres.filter(g => userGenres.includes(g)).length;
  return matches * 5;
};

// Cosine similarity between two rating vectors
const cosineSimilarity = (vecA, vecB) => {
  const keys = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  let dot = 0, magA = 0, magB = 0;
  keys.forEach(k => {
    const a = vecA[k] || 0;
    const b = vecB[k] || 0;
    dot += a * b;
    magA += a * a;
    magB += b * b;
  });
  return magA && magB ? dot / (Math.sqrt(magA) * Math.sqrt(magB)) : 0;
};

// @GET /api/recommendations/movies
const getMovieRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const genres = user.preferredGenres.length ? user.preferredGenres : ['Action', 'Drama'];

    // Fetch movies for each genre
    const genreMap = {
      Action: 28, Comedy: 35, Drama: 18, Horror: 27, Romance: 10749,
      'Sci-Fi': 878, Thriller: 53, Animation: 16, Fantasy: 14, Mystery: 9648
    };

    const genreId = genreMap[genres[0]] || 28;
    const { data } = await axios.get(
      `${TMDB_BASE}/discover/movie?api_key=${process.env.TMDB_API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`
    );

    // Score each movie
    const scored = data.results.map(movie => {
      const movieGenres = movie.genre_ids.map(id => Object.keys(genreMap).find(g => genreMap[g] === id)).filter(Boolean);
      const cs = contentScore(movieGenres, genres);
      const collab = Math.random() * 3; // simplified collaborative score
      return { ...movie, finalScore: cs * 0.6 + collab * 0.4 };
    });

    scored.sort((a, b) => b.finalScore - a.finalScore);
    res.json(scored.slice(0, 10));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/recommendations/books
const getBookRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const genre = user.preferredGenres[0] || 'fiction';

    const { data } = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=subject:${genre}&orderBy=relevance&maxResults=20&key=${process.env.GOOGLE_BOOKS_API_KEY}`
    );

    res.json(data.items || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMovieRecommendations, getBookRecommendations };