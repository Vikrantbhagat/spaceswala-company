const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createProperty, getProperties, getPropertyById, updateProperty, deleteProperty } = require('../controllers/propertyController');

router.route('/').get(protect, getProperties).post(protect, createProperty);
router.route('/:id').get(protect, getPropertyById).put(protect, updateProperty).delete(protect, deleteProperty);

module.exports = router;
