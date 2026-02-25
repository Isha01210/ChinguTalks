const User = require('../models/User.model');
const Interaction = require('../models/Interaction.model');

// @GET /api/user/profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @PUT /api/user/profile
const updateProfile = async (req, res) => {
  try {
    const { name, preferredGenres, mood } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, preferredGenres, mood },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/user/analytics
const getAnalytics = async (req, res) => {
  try {
    const interactions = await Interaction.find({ userId: req.user._id });
    const movieViews = interactions.filter(i => i.type === 'movie' && i.interactionType === 'view').length;
    const bookViews = interactions.filter(i => i.type === 'book' && i.interactionType === 'view').length;
    const likes = interactions.filter(i => i.interactionType === 'like').length;
    const ratings = interactions.filter(i => i.interactionType === 'rate');
    const avgRating = ratings.length ? (ratings.reduce((s, r) => s + r.rating, 0) / ratings.length).toFixed(1) : 0;

    res.json({ movieViews, bookViews, likes, ratings: ratings.length, avgRating, total: interactions.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfile, updateProfile, getAnalytics };