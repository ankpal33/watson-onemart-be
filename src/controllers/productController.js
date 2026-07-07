const Product = require("../models/Product");

// GET /api/products — all products with their subcategory and category
// GET /api/products?subcategory=<subcategoryId> — filtered by subcategory
// GET /api/products?category=pantry|fresh|snacks (fuzzy match on category name)
const getProducts = async (req, res) => {
    try {
        const { subcategory, category } = req.query;

        let products = await Product.find()
            .populate({
                path: "subcategory",
                populate: { path: "category", select: "name icon color bgColor" }
            });

        // Filter by subcategory ID (exact)
        if (subcategory) {
            products = products.filter(p => p.subcategory?._id?.toString() === subcategory);
        }

        // Filter by category name (fuzzy, case-insensitive)
        if (category) {
            const queryLower = category.toLowerCase().trim();
            products = products.filter(p =>
                p.subcategory?.category?.name?.toLowerCase().includes(queryLower)
            );
        }

        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { getProducts };
