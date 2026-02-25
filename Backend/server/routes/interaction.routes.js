const express = require('express');
const router = express.Router();
const { logInteraction, getHistory } = require('../controllers/interaction.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/', protect, logInteraction);
router.get('/history', protect, getHistory);

module.exports = router;