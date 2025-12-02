const express = require('express');
const { register, login } = require('../controllers/authController');

const router = express.Router();

// @route   POST /api/users/register
// @desc    Register a new user
router.post('/register', register);

// @route   POST /api/users/login
// @desc    Login user
router.post('/login', login);

module.exports = router;


