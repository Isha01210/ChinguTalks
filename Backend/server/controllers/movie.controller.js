const axios = require('axios');

const TMDB_BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

// @GET /api/movies/trending
const getTrending = async (req, res) => {
  try {
    const { data } = await axios.get(`${TMDB_BASE}/trending/movie/week?api_key=${API_KEY}`);
    res.json(data.results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/movies/search?q=query
const searchMovies = async (req, res) => {
  try {
    const { q } = req.query;
    const { data } = await axios.get(`${TMDB_BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(q)}`);
    res.json(data.results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/movies/genre/:genre
const getByGenre = async (req, res) => {
  try {
    const genreMap = {
      Action: 28, Comedy: 35, Drama: 18, Horror: 27, Romance: 10749,
      'Sci-Fi': 878, Thriller: 53, Animation: 16, Fantasy: 14, Mystery: 9648
    };
    const genreId = genreMap[req.params.genre] || 28;
    const { data } = await axios.get(
      `${TMDB_BASE}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`
    );
    res.json(data.results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/movies/:id
const getMovieById = async (req, res) => {
  try {
    const { data } = await axios.get(
      `${TMDB_BASE}/movie/${req.params.id}?api_key=${API_KEY}&append_to_response=credits,similar`
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTrending, searchMovies, getByGenre, getMovieById };