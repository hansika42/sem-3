const express = require('express');
const router = express.Router();
const {
  getMyReferences,
  createReference,
  toggleReferenceDone,
  deleteReference,
} = require('../controllers/referenceController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getMyReferences);
router.post('/', protect, createReference);
router.put('/:id/toggle', protect, toggleReferenceDone);
router.delete('/:id', protect, deleteReference);

module.exports = router;