const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        products: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                },
                priceAtPurchase: {
                    type: Number,
                    required: true,
                    min: 0
                },
                _id: false
            }
        ],
        totalPrice: {
            type: Number,
            required: true,
            min: 0
        },
        discountCode: {
            type: String,
            default: null
        },
        discount: {
            type: Number,
            default: 0,
            min: 0
        },
        status: {
            type: String,
            enum: ['Pending', 'Completed'],
            default: 'Pending'
        }
    },
    { timestamps: true }
);

// Calculate total price from products
orderSchema.pre('save', function (next) {
    if (this.isModified('products') || this.isModified('discount')) {
        const subtotal = this.products.reduce((sum, item) => {
            return sum + (item.quantity * item.priceAtPurchase);
        }, 0);
        this.totalPrice = Math.max(0, subtotal - (this.discount || 0));
    }
    next();
});

module.exports = mongoose.model('Order', orderSchema);
