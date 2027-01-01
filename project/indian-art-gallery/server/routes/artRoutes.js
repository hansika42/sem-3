const express = require('express');
const router = express.Router();
const { getAllArt, getArtBySlug, toggleArtLike } = require('../controllers/artController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getAllArt);
router.get('/:slug', getArtBySlug);
router.put('/:id/like', protect, toggleArtLike);

module.exports = router;