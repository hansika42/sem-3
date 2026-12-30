const mongoose = require('mongoose');

const referenceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true },
    notes: { type: String, default: '' },
    artStyle: { type: String, default: '' },
    isDone: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reference', referenceSchema);