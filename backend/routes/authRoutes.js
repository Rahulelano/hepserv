const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/authMiddleware');

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'hapserv@2026';
const JWT_SECRET = process.env.JWT_SECRET || 'hapserv_admin_secret_key_2026_secure_token';

// POST /api/auth/login - Admin Login with credentials
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required.',
      });
    }

    // Compare with configured admin credentials (case-insensitive for username)
    const isUsernameMatch = username.trim().toLowerCase() === ADMIN_USERNAME.toLowerCase();
    const isPasswordMatch = password.trim() === ADMIN_PASSWORD;

    if (!isUsernameMatch || !isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password. Please try again.',
      });
    }

    // Generate JWT token (valid for 7 days)
    const token = jwt.sign(
      {
        username: ADMIN_USERNAME,
        role: 'admin',
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Admin authentication successful!',
      token,
      user: {
        username: ADMIN_USERNAME,
        role: 'admin',
      },
    });
  } catch (error) {
    console.error('Error during admin login:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during authentication.',
      error: error.message,
    });
  }
});

// GET /api/auth/verify - Verify active admin token
router.get('/verify', authMiddleware, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

module.exports = router;
