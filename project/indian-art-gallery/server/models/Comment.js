const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    artForm: { type: mongoose.Schema.Types.ObjectId, ref: 'ArtForm' },
    artwork: { type: mongoose.Schema.Types.ObjectId, ref: 'Artwork' },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true, maxlength: 500 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', commentSchema);