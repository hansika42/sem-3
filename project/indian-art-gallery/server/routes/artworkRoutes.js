const express = require('express');
const router = express.Router();
const {
  getArtworks,
  getArtworkById,
  createArtwork,
  updateArtwork,
  deleteArtwork,
  toggleLike,
  toggleFavorite,
} = require('../controllers/artworkController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getArtworks);
router.get('/:id', getArtworkById);
router.post('/', protect, createArtwork);
router.put('/:id', protect, updateArtwork);
router.delete('/:id', protect, deleteArtwork);
router.put('/:id/like', protect, toggleLike);
router.put('/:id/favorite', protect, toggleFavorite);

module.exports = router;