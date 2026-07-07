const Subcategory = require("../models/Subcategory");

// GET /api/subcategories — all subcategories with their parent category
// GET /api/subcategories?category=<categoryId> — filtered by category
const getSubcategories = async (req, res) => {
    try {
        const { category } = req.query;

        const filter = {};
        if (category) filter.category = category;

        const subcategories = await Subcategory.find(filter).populate("category", "name icon color bgColor");
        return res.status(200).json(subcategories);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { getSubcategories };
