const express = require('express');
const {
    createOrder,
    getUserOrders,
    getOrderById,
    getAllOrders
} = require('../controllers/orderController');
const { authMiddleware,adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// Protected routes (require authentication)
router.post('/', authMiddleware, createOrder);
router.get('/all', authMiddleware,adminMiddleware, getAllOrders);
router.get('/my-orders', authMiddleware, getUserOrders);
router.get('/:id', authMiddleware, getOrderById);

module.exports = router;
