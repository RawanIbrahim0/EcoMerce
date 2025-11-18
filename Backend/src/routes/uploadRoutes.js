const express = require('express');
const { uploadImage } = require('../controllers/uploadController');
const upload = require('../config/multer');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Upload route - requires authentication
router.post('/', authMiddleware, upload.single('image'), uploadImage);

module.exports = router;
