const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
    try {
        const {
            orderItems,
            restaurant,
            totalPrice,
            deliveryLocation,
            paymentMethod
        } = req.body;

        if (orderItems && orderItems.length === 0) {
            res.status(400).json({ message: 'No order items' });
            return;
        } else {
            const order = new Order({
                orderItems,
                user: req.user._id,
                restaurant,
                totalPrice,
                deliveryLocation,
                paymentMethod
            });

            const createdOrder = await order.save();
            res.status(201).json(createdOrder);
        }
    } catch (error) {
        console.error("Order Creation Error:", error);
        res.status(500).json({ message: error.message || 'Error occurred while placing the order' });
    }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
    const order = await Order.findById(req.params.id)
        .populate('user', 'name email')
        .populate('restaurant', 'name location');

    if (order) {
        // Augment with mock driver and location data for live tracking screen
        const orderObj = order.toObject();
        orderObj.driver = {
            name: 'Ravi Kumar',
            phone: '+91 9876543210',
            rating: '4.8',
        };
        orderObj.driverCurrentLocation = {
            latitude: 12.9141 + Math.random() * 0.01,
            longitude: 77.6101 + Math.random() * 0.01,
        };
        if (!orderObj.eta) orderObj.eta = '28 min';
        // Map 'Pending' to first visible step
        if (orderObj.status === 'Pending') orderObj.status = 'Preparing';
        res.json(orderObj);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).populate('restaurant', 'name image');
    res.json(orders);
};

module.exports = {
    addOrderItems,
    getOrderById,
    getMyOrders,
};
