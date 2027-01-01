const Artwork = require('../models/Artwork');
const User = require('../models/User');

// GET /api/artworks?state=Rajasthan&style=Madhubani&forSale=true&search=lotus
exports.getArtworks = async (req, res) => {
  try {
    const { state, style, forSale, search, artist } = req.query;
    const filter = {};
    if (state) filter.stateName = { $regex: state, $options: 'i' };
    if (style) filter.artStyle = { $regex: style, $options: 'i' };
    if (forSale === 'true') filter.forSale = true;
    if (artist) filter.artist = artist;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const artworks = await Artwork.find(filter)
      .populate('artist', 'name username avatarUrl state')
      .sort({ createdAt: -1 });
    res.json(artworks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/artworks/:id
exports.getArtworkById = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id).populate(
      'artist',
      'name username avatarUrl state bio'
    );
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/artworks (Private)
exports.createArtwork = async (req, res) => {
  try {
    const { title, description, imageUrl, stateName, artStyle, forSale, price, medium } = req.body;
    const artwork = await Artwork.create({
      artist: req.user._id,
      title,
      description,
      imageUrl,
      stateName,
      artStyle,
      forSale: Boolean(forSale),
      price: forSale ? Number(price || 0) : 0,
      medium: medium || '',
      status: forSale ? 'available' : 'showcase',
    });
    res.status(201).json(artwork);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/artworks/:id (Private - Owner only)
exports.updateArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
    if (artwork.artist.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this artwork' });
    }

    Object.assign(artwork, req.body);
    const updated = await artwork.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/artworks/:id (Private - Owner only)
exports.deleteArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });
    if (artwork.artist.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this artwork' });
    }

    await artwork.deleteOne();
    res.json({ message: 'Artwork deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/artworks/:id/like (Private)
exports.toggleLike = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: 'Artwork not found' });

    const userId = req.user._id.toString();
    const index = artwork.likes.findIndex((id) => id.toString() === userId);
    if (index === -1) artwork.likes.push(req.user._id);
    else artwork.likes.splice(index, 1);

    await artwork.save();
    res.json({ likesCount: artwork.likes.length, liked: index === -1 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/artworks/:id/favorite (Private)
exports.toggleFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const artworkId = req.params.id;
    const isFav = user.favorites.some((id) => id.toString() === artworkId);

    if (isFav) user.favorites.pull(artworkId);
    else user.favorites.push(artworkId);

    await user.save();
    res.json({ favorited: !isFav, favoritesCount: user.favorites.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};