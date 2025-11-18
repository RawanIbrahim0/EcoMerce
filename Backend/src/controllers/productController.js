const Product = require('../models/Product');

const getAllProducts = async (req, res) => {
    try {
        const { category, minPrice, maxPrice, search } = req.query;

        let query = {};

        if (category) {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = parseFloat(minPrice);
            if (maxPrice) query.price.$lte = parseFloat(maxPrice);
        }

        const products = await Product.find(query);
        res.status(200).json({ count: products.length, products });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch products', error: error.message });
    }
};

const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({ product });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch product', error: error.message });
    }
};

const getProductsByCategory = async (req, res) => {
    try {
        const { category } = req.params;

        if (!category) {
            return res.status(400).json({ message: 'Category is required' });
        }

        const products = await Product.find({ category });

        res.status(200).json({
            count: products.length,
            category,
            products
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch category products', error: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const { name, price, image, type, description, size, rating, category, colors } = req.body;

        if (!name || !price || !image || !type || !description || !size || !category) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const product = new Product({
            name,
            price,
            image,
            type,
            description,
            size,
            rating: rating || 0,
            category,
            colors: Array.isArray(colors) ? colors : []
        });

        await product.save();

        res.status(201).json({
            message: 'Product created successfully',
            product
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to create product', error: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, image, type, description, size, rating, category, colors } = req.body;

        const product = await Product.findByIdAndUpdate(
            id,
            {
                name,
                price,
                image,
                type,
                description,
                size,
                rating,
                category,
                colors: Array.isArray(colors) ? colors : undefined
            },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({
            message: 'Product updated successfully',
            product
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update product', error: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete product', error: error.message });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    createProduct,
    updateProduct,
    deleteProduct
};
