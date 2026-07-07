const Category = require("../models/Category");

// GET /api/categories — list all categories
const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({});
        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { getCategories };
