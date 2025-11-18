const path = require('path');

const uploadImage = (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image file provided' });
        }

        // Generate image URL
        const imageUrl = `/uploads/${req.file.filename}`;

        res.status(200).json({
            message: 'Image uploaded successfully',
            imageUrl,
            filename: req.file.filename
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ message: 'Failed to upload image', error: error.message });
    }
};

module.exports = { uploadImage };
