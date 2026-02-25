const axios = require('axios');

const GB_BASE = 'https://www.googleapis.com/books/v1';
const API_KEY = process.env.GOOGLE_BOOKS_API_KEY;

// @GET /api/books/trending
const getTrending = async (req, res) => {
  try {
    const { data } = await axios.get(
      `${GB_BASE}/volumes?q=bestseller&orderBy=relevance&maxResults=20&key=${API_KEY}`
    );
    res.json(data.items || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/books/search?q=query
const searchBooks = async (req, res) => {
  try {
    const { q } = req.query;
    const { data } = await axios.get(
      `${GB_BASE}/volumes?q=${encodeURIComponent(q)}&maxResults=20&key=${API_KEY}`
    );
    res.json(data.items || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/books/genre/:genre
const getByGenre = async (req, res) => {
  try {
    const { data } = await axios.get(
      `${GB_BASE}/volumes?q=subject:${encodeURIComponent(req.params.genre)}&orderBy=relevance&maxResults=20&key=${API_KEY}`
    );
    res.json(data.items || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/books/:id
const getBookById = async (req, res) => {
  try {
    const { data } = await axios.get(
      `${GB_BASE}/volumes/${req.params.id}?key=${API_KEY}`
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getTrending, searchBooks, getByGenre, getBookById };