const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// POST /api/auth/register
exports.registerUser = async (req, res) => {
  try {
    const { name, username, email, password, state, styles } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'Email or username already exists' });
    }

    const user = await User.create({
      name,
      username,
      email,
      password,
      state: state || '',
      styles: styles || [],
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      state: user.state,
      styles: user.styles,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        bio: user.bio,
        avatarUrl: user.avatarUrl,
        state: user.state,
        styles: user.styles,
        token: generateToken(user._id),
      });
    }

    res.status(401).json({ message: 'Invalid email or password' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/auth/me (Private)
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('favorites');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/auth/profile (Private)
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = req.body.name ?? user.name;
    user.bio = req.body.bio ?? user.bio;
    user.avatarUrl = req.body.avatarUrl ?? user.avatarUrl;
    user.state = req.body.state ?? user.state;
    user.styles = req.body.styles ?? user.styles;

    const updated = await user.save();
    res.json({
      _id: updated._id,
      name: updated.name,
      username: updated.username,
      email: updated.email,
      bio: updated.bio,
      avatarUrl: updated.avatarUrl,
      state: updated.state,
      styles: updated.styles,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/auth/artist/:username (Public Artist Profile)
exports.getArtistProfile = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() })
      .select('-password -email')
      .populate('followers', 'name username avatarUrl')
      .populate('following', 'name username avatarUrl');

    if (!user) return res.status(404).json({ message: 'Artist not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/auth/follow/:id (Private)
exports.toggleFollow = async (req, res) => {
  try {
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: 'You cannot follow yourself' });
    }

    const targetUser = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user._id);

    if (!targetUser) return res.status(404).json({ message: 'Artist not found' });

    const isFollowing = currentUser.following.includes(targetUser._id);
    if (isFollowing) {
      currentUser.following.pull(targetUser._id);
      targetUser.followers.pull(currentUser._id);
    } else {
      currentUser.following.push(targetUser._id);
      targetUser.followers.push(currentUser._id);
    }

    await currentUser.save();
    await targetUser.save();

    res.json({ following: !isFollowing, followersCount: targetUser.followers.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};