const mongoose = require('mongoose');

const artFormSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    type: { type: String, enum: ['featured', 'state'], required: true },
    stateName: { type: String, trim: true },
    region: {
      type: String,
      enum: ['North', 'South', 'East', 'West', 'Northeast', 'Central', 'UT'],
    },
    description: { type: String, required: true },
    originPeriod: { type: String, default: 'Traditional' },
    imageUrl: { type: String, required: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('ArtForm', artFormSchema);