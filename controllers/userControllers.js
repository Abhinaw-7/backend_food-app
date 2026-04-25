const User = require('../models/User');
const jwt = require('jsonwebtoken');

// A helper function to create a JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password, phone } = req.body;

    try {
        const userExists = await User.findOne({ 
            $or: [{ email }, { phone }] 
        });

        if (userExists) {
            if (userExists.email === email) {
                return res.status(400).json({ message: 'Email address already registered' });
            }
            if (userExists.phone === phone) {
                return res.status(400).json({ message: 'Phone number already registered' });
            }
        }

        const user = await User.create({
            name,
            email,
            phone,
            password,
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                isAdmin: user.isAdmin,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data provided' });
        }
    } catch (error) {
        console.error("Signup Error:", error);
        res.status(500).json({ 
            message: error.message || 'Server error during signup. Please try again.' 
        });
    }
};

// @desc    Auth user & get token (Login)
// @route   POST /api/users/login
// @access  Public
const authUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id),
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            isAdmin: user.isAdmin,
            addresses: user.addresses,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const updateData = {};
        
        // Only include fields that are actually in req.body
        if (req.body.name) updateData.name = req.body.name;
        if (req.body.email) updateData.email = req.body.email;
        if (req.body.phone) updateData.phone = req.body.phone;
        if (req.body.addresses) updateData.addresses = req.body.addresses;
        
        // Manually hash password if provided, since findIdAndUpdate doesn't trigger pre-save
        if (req.body.password) {
            const bcrypt = require('bcryptjs');
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(req.body.password, salt);
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (updatedUser) {
            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                isAdmin: updatedUser.isAdmin,
                token: generateToken(updatedUser._id),
                addresses: updatedUser.addresses,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error("Update Profile Error:", error);
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            res.status(400).json({ message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists` });
        } else {
            res.status(500).json({ message: error.message || 'Internal Server Error while updating profile' });
        }
    }
};

// @desc    Get user favorites
// @route   GET /api/users/favorites
// @access  Private
const getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('favorites');

        if (user) {
            // Filter out any favorites that might have been deleted from the Restaurant collection
            const activeFavorites = user.favorites.filter(f => f !== null);
            res.json(activeFavorites);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error("Get Favorites Error:", error);
        res.status(500).json({ message: error.message || 'Server Error' });
    }
};

// @desc    Toggle user favorite restaurant
// @route   POST /api/users/favorites/:id
// @access  Private
const toggleFavorite = async (req, res) => {
    try {
        const userId = req.user._id;
        const restaurantId = req.params.id;

        // Simple validation for Hexadecimal ObjectId string
        if (!restaurantId || !restaurantId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ message: 'Invalid Restaurant ID format' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if already in favorites
        const isCurrentlyFavorite = user.favorites.some(
            (favId) => favId.toString() === restaurantId
        );

        if (isCurrentlyFavorite) {
            // Atomic remove from array
            await User.findByIdAndUpdate(userId, { 
                $pull: { favorites: restaurantId } 
            });
            res.json({ message: 'Removed from favorites', isFavorite: false });
        } else {
            // Atomic add to array
            await User.findByIdAndUpdate(userId, { 
                $addToSet: { favorites: restaurantId } 
            });
            res.json({ message: 'Added to favorites', isFavorite: true });
        }
    } catch (error) {
        console.error("Toggle Favorite Error:", error);
        res.status(500).json({ 
            message: error.message || 'Server error while toggling favorite' 
        });
    }
};

module.exports = {
    registerUser,
    authUser,
    getUserProfile,
    updateUserProfile,
    getFavorites,
    toggleFavorite,
};
