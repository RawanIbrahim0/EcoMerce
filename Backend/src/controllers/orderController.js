const Order = require('../models/Order');
const Product = require('../models/Product');


const createOrder = async (req, res) => {
    try {
        const { products, discountCode } = req.body;
        const userId = req.userId;

        if (!products || !Array.isArray(products) || products.length === 0) {
            return res.status(400).json({ message: 'Products array is required and cannot be empty' });
        }

        // قائمة كودات الخصم
        const discountCodes = {
            SALE10: 0.10,
            WELCOME20: 0.20,
            VIP30: 0.30
        };

        let discountPercentage = 0;

        // إذا المستخدم أدخل كود صالح
        if (discountCode && discountCodes[discountCode]) {
            discountPercentage = discountCodes[discountCode];
        }

        const enrichedProducts = [];
        let subtotal = 0;

        for (const item of products) {
            if (!item.productId || !item.quantity || item.quantity < 1) {
                return res.status(400).json({ message: 'Each product must have valid productId and quantity' });
            }

            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ message: `Product with ID ${item.productId} not found` });
            }

            const priceAtPurchase = product.price;
            const itemTotal = priceAtPurchase * item.quantity;

            enrichedProducts.push({
                productId: item.productId,
                quantity: item.quantity,
                priceAtPurchase
            });

            subtotal += itemTotal;
        }

        // حساب الخصم
        const discountAmount = subtotal * discountPercentage;

        // المجموع النهائي
        const finalTotal = Math.max(0, subtotal - discountAmount);

        // إنشاء الطلب
        const order = new Order({
            userId,
            products: enrichedProducts,
            totalPrice: finalTotal,
            discount: discountAmount,   // القيمة المخصومة
            discountCode: discountCode || null,
            status: 'Pending'
        });

        await order.save();

        await order.populate('products.productId', 'name price image');

        res.status(201).json({
            message: 'Order created successfully',
            order: {
                id: order._id,
                userId: order.userId,
                products: order.products,
                subtotal,
                discountCode,
                discount: order.discount,
                totalPrice: order.totalPrice,
                status: order.status,
                createdAt: order.createdAt
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Failed to create order', error: error.message });
    }
};

const getAllOrders = async (req, res) => {
    try {
        // فقط المدير يقدر يشوف كل الطلبات
        if (req.userRole !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to view all orders' });
        }

        const orders = await Order.find()
            .populate('userId', 'name email') 
            .populate('products.productId', 'name price image')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: orders.length,
            orders
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch all orders', error: error.message });
    }
};

const getUserOrders = async (req, res) => {
    try {
        const userId = req.userId;

        const orders = await Order.find({ userId })
            .populate('products.productId', 'name price image')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: orders.length,
            orders
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
    }
};

const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const order = await Order.findById(id)
            .populate('products.productId', 'name price image description')
            .populate('userId', 'name email');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Verify user owns this order (unless admin)
        if (order.userId._id.toString() !== userId && req.userRole !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to view this order' });
        }

        res.status(200).json({ order });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch order', error: error.message });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    getAllOrders
};
