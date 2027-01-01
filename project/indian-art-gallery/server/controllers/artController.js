const ArtForm = require('../models/ArtForm');

// GET /api/art?type=featured|state&region=North&search=mandala
exports.getAllArt = async (req, res) => {
  try {
    const { type, region, search } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (region) filter.region = region;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { stateName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    const arts = await ArtForm.find(filter).sort({ createdAt: 1 });
    res.json(arts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/art/:slug
exports.getArtBySlug = async (req, res) => {
  try {
    const art = await ArtForm.findOne({ slug: req.params.slug });
    if (!art) return res.status(404).json({ message: 'Art form not found' });
    res.json(art);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/art/:id/like (Private)
exports.toggleArtLike = async (req, res) => {
  try {
    const art = await ArtForm.findById(req.params.id);
    if (!art) return res.status(404).json({ message: 'Art form not found' });

    const userId = req.user._id.toString();
    const index = art.likes.findIndex((id) => id.toString() === userId);
    if (index === -1) art.likes.push(req.user._id);
    else art.likes.splice(index, 1);

    await art.save();
    res.json({ likesCount: art.likes.length, liked: index === -1 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};