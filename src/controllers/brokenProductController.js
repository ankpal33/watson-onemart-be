const BrokenProduct = require("../models/BrokenProduct");

// GET /api/broken-products — get broken items grouped by date
const getBrokenProducts = async (req, res) => {
    try {
        const logs = await BrokenProduct.find().sort({ date: -1 });
        
        // Group by date (YYYY-MM-DD)
        const grouped = {};
        logs.forEach(log => {
            const dateStr = log.date.toISOString().split("T")[0];
            if (!grouped[dateStr]) {
                grouped[dateStr] = [];
            }
            grouped[dateStr].push({
                itemName: log.itemName,
                sku: log.sku,
                brokenQty: log.brokenQty,
                createdAt: log.createdAt
            });
        });

        const result = Object.keys(grouped).map(date => ({
            date,
            items: grouped[date]
        }));

        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// POST /api/broken-products — directly log a broken product
const logBrokenProduct = async (req, res) => {
    try {
        const { sku, itemName, brokenQty, date } = req.body;

        if (!sku || !itemName || brokenQty === undefined || typeof brokenQty !== "number" || brokenQty <= 0) {
            return res.status(400).json({ 
                message: "sku, itemName, and brokenQty (positive number) are required" 
            });
        }

        const logEntry = await BrokenProduct.create({
            sku,
            itemName,
            brokenQty,
            date: date ? new Date(date) : undefined
        });

        return res.status(201).json(logEntry);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getBrokenProducts,
    logBrokenProduct
};
