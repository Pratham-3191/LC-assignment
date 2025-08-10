const express = require('express');
const router = express.Router();
const { getAllUrls, deleteUrl } = require('../controllers/adminController');

// Middleware to check admin key
const checkAdminKey = (req, res, next) => {
    const key = req.header('x-admin-key');
    if (!key || key !== process.env.ADMIN_KEY) {
        return res.status(401).json({ message: 'Invalid admin key' });
    }
    next();
};

// Protected admin routes
router.get('/urls', checkAdminKey, getAllUrls);
router.delete('/urls/:id', checkAdminKey, deleteUrl);

module.exports = router;
