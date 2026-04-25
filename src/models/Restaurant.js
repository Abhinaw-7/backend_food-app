const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    cuisine: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    coordinates: {
        latitude: { type: Number },
        longitude: { type: Number }
    },
    rating: {
        type: Number,
        default: 0
    },
    deliveryTime: {
        type: String,
        required: true
    },
    distance: {
        type: String,
        required: true
    },
    isPopular: {
        type: Boolean,
        default: false
    },
    isTopRated: {
        type: Boolean,
        default: false
    },
    image: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
