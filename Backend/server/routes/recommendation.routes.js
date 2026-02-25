const express = require('express');
const router = express.Router();
const { getMovieRecommendations, getBookRecommendations } = require('../controllers/recommendation.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/movies', protect, getMovieRecommendations);
router.get('/books', protect, getBookRecommendations);

module.exports = router;