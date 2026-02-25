const Interaction = require('../models/Interaction.model');
const User = require('../models/User.model');

// @POST /api/interactions
const logInteraction = async (req, res) => {
  try {
    const { itemId, type, interactionType, rating } = req.body;
    const interaction = await Interaction.create({
      userId: req.user._id,
      itemId, type, interactionType, rating
    });

    // Update user liked/watchlist arrays
    if (interactionType === 'like') {
      const field = type === 'movie' ? 'likedMovies' : 'likedBooks';
      await User.findByIdAndUpdate(req.user._id, { $addToSet: { [field]: itemId } });
    }
    if (interactionType === 'watchlist') {
      await User.findByIdAndUpdate(req.user._id, { $addToSet: { watchlist: itemId } });
    }
    if (interactionType === 'rate' && rating) {
      await User.findByIdAndUpdate(req.user._id, {
        $push: { ratings: { itemId, type, rating } }
      });
    }

    res.status(201).json(interaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @GET /api/interactions/history
const getHistory = async (req, res) => {
  try {
    const interactions = await Interaction.find({ userId: req.user._id })
      .sort({ timestamp: -1 }).limit(50);
    res.json(interactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { logInteraction, getHistory };