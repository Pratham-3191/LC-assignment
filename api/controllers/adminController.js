const Url = require('../models/Url');

// Get all shortened URLs
exports.getAllUrls = async (req, res) => {
    try {
        const urls = await Url.find().sort({ createdAt: -1 });
        res.json(urls);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a URL
exports.deleteUrl = async (req, res) => {
    try {
        await Url.findByIdAndDelete(req.params.id);
        res.json({ message: "URL deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

