const express = require('express');
const router = express.Router();
const { getTrending, searchMovies, getByGenre, getMovieById } = require('../controllers/movie.controller');

router.get('/trending', getTrending);
router.get('/search', searchMovies);
router.get('/genre/:genre', getByGenre);
router.get('/:id', getMovieById);

module.exports = router;