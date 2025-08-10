const express = require('express');
const router = express.Router();
const { createShortUrl, redirectUrl } = require('../controllers/urlController');

router.post('/api/shorten', createShortUrl);
router.get('/:shortId', redirectUrl);

module.exports = router;
