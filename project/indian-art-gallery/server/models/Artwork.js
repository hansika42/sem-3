const mongoose = require('mongoose');

const artworkSchema = new mongoose.Schema(
  {
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, maxlength: 1000 },
    imageUrl: { type: String, required: true },
    stateName: { type: String, required: true, trim: true },
    artStyle: { type: String, required: true, trim: true },
    forSale: { type: Boolean, default: false },
    price: { type: Number, default: 0 },
    medium: { type: String, default: '' },
    status: { type: String, enum: ['available', 'sold', 'showcase'], default: 'showcase' },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Artwork', artworkSchema);