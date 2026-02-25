const express = require('express');
const router = express.Router();
const { getTrending, searchBooks, getByGenre, getBookById } = require('../controllers/book.controller');

router.get('/trending', getTrending);
router.get('/search', searchBooks);
router.get('/genre/:genre', getByGenre);
router.get('/:id', getBookById);

module.exports = router;