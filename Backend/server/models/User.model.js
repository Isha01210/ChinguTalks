const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: '' },
  preferredGenres: [{ type: String }],
  likedMovies: [{ type: String }],
  likedBooks: [{ type: String }],
  watchlist: [{ type: String }],
  ratings: [
    {
      itemId: String,
      type: { type: String, enum: ['movie', 'book'] },
      rating: { type: Number, min: 1, max: 5 }
    }
  ],
  mood: { type: String, default: 'neutral' }
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);