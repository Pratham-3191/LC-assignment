const shortid = require('shortid');
const Url = require('../models/Url');

// Create short URL
exports.createShortUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;
        if (!originalUrl) {
            return res.status(400).json({ message: "Original URL is required" });
        }

        const shortId = shortid.generate();
        
        const newUrl = await Url.create({ shortId, originalUrl });
        
        console.log(`${req.protocol}://${req.get('host')}/${shortId}`)
        res.json({ 
             shortId,  
            shortUrl: `${req.protocol}://${req.get('host')}/${shortId}`, 
            originalUrl: newUrl.originalUrl 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Redirect short URL
exports.redirectUrl = async (req, res) => {
    try {
        const url = await Url.findOne({ shortId: req.params.shortId });
        if (!url) {
            return res.status(404).json({ message: "URL not found" });
        }

        url.clicks++;
        await url.save();

        res.redirect(url.originalUrl);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
