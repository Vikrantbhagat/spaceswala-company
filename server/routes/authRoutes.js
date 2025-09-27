const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

router.post('/auth/v1/signup', registerUser);

router.post('/auth/v1/login', loginUser);

module.exports = router;
