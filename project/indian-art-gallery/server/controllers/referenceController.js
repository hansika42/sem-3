const Reference = require('../models/Reference');

// GET /api/references (Private)
exports.getMyReferences = async (req, res) => {
  try {
    const items = await Reference.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/references (Private)
exports.createReference = async (req, res) => {
  try {
    const { title, imageUrl, notes, artStyle } = req.body;
    const item = await Reference.create({
      user: req.user._id,
      title,
      imageUrl,
      notes: notes || '',
      artStyle: artStyle || '',
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/references/:id/toggle (Private)
exports.toggleReferenceDone = async (req, res) => {
  try {
    const item = await Reference.findOne({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Reference not found' });

    item.isDone = !item.isDone;
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/references/:id (Private)
exports.deleteReference = async (req, res) => {
  try {
    const item = await Reference.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) return res.status(404).json({ message: 'Reference not found' });
    res.json({ message: 'Reference removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};