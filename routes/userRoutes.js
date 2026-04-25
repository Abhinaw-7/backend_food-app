const express = require('express');
const router = express.Router();
const { 
    registerUser, 
    authUser, 
    getUserProfile, 
    updateUserProfile,
    getFavorites,
    toggleFavorite
} = require('../controllers/userControllers');
const { protect } = require('../middleware/authMiddleware');

// Register a new user: POST /api/users
router.post('/', registerUser);

// Login: POST /api/users/login
router.post('/login', authUser);

// Profile (Protected): GET & PUT /api/users/profile
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

// Favorites (Protected)
router.get('/favorites', protect, getFavorites);
router.post('/favorites/:id', protect, toggleFavorite);

module.exports = router;
