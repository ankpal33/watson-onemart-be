const Item = require("../models/Item");

// GET /api/items                             — all items with full hierarchy
// GET /api/items?product=Pulses             — fuzzy filter by product name
// GET /api/items?product=<productId>        — exact filter by product ID
// GET /api/items?subcategory=<id>           — filter by subcategory ID
// GET /api/items?subcategory=Grains         — fuzzy filter by subcategory name
// GET /api/items?category=pantry            — fuzzy filter by category name
const getItems = async (req, res) => {
    try {
        const { product, category, subcategory } = req.query;

        let items = await Item.find()
            .populate({
                path: "product",
                populate: {
                    path: "subcategory",
                    populate: { path: "category", select: "name icon color bgColor" }
                }
            });

        // Filter by product: name (fuzzy) OR _id (exact)
        if (product) {
            const queryLower = product.toLowerCase().trim();
            items = items.filter(i =>
                i.product?.name?.toLowerCase().includes(queryLower) ||
                i.product?._id?.toString() === product
            );
        }

        // Filter by subcategory: name (fuzzy) OR _id (exact)
        if (subcategory) {
            const queryLower = subcategory.toLowerCase().trim();
            items = items.filter(i =>
                i.product?.subcategory?.name?.toLowerCase().includes(queryLower) ||
                i.product?.subcategory?._id?.toString() === subcategory
            );
        }

        // Filter by category name (fuzzy, case-insensitive)
        if (category) {
            const queryLower = category.toLowerCase().trim();
            items = items.filter(i =>
                i.product?.subcategory?.category?.name?.toLowerCase().includes(queryLower)
            );
        }

        return res.status(200).json(items);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { getItems };
