const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { registerUser, loginUser, googleAuth, getUserProfile } = require('../controllers/authController');

router.post('/auth/v1/signup', registerUser);
router.post('/auth/v1/google-login', googleAuth);
router.post('/auth/v1/login', loginUser);

router.get('/auth/v1/profile', protect, getUserProfile);


module.exports = router;
