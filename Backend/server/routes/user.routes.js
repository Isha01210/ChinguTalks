const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getAnalytics } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/analytics', protect, getAnalytics);

module.exports = router;