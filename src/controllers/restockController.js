const RestockItem = require("../models/RestockItem");
const Item = require("../models/Item");
const BrokenProduct = require("../models/BrokenProduct");

// GET /api/restock — get all restock items
const getRestockItems = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = {};
        if (status) {
            filter.status = status;
        }
        const items = await RestockItem.find(filter).sort({ createdAt: -1 });
        return res.status(200).json(items);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// POST /api/restock — overwrite/create new restock list
const createRestockList = async (req, res) => {
    try {
        const itemsList = req.body;

        if (!Array.isArray(itemsList)) {
            return res.status(400).json({ message: "Request body must be an array of items" });
        }

        // Validate items
        for (const item of itemsList) {
            if (!item.categoryName || !item.productName || !item.itemName || !item.sku) {
                return res.status(400).json({ 
                    message: "Each item must have categoryName, productName, itemName, and sku" 
                });
            }
        }

        // Clear existing restock list to overwrite
        await RestockItem.deleteMany({});

        // Insert new restock items
        const newItems = await RestockItem.insertMany(
            itemsList.map(item => ({
                categoryName: item.categoryName,
                productName: item.productName,
                itemName: item.itemName,
                itemSize: item.itemSize,
                sku: item.sku,
                status: "pending"
            }))
        );

        return res.status(201).json(newItems);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// PATCH /api/restock/:id/confirm — confirm a restock task
const confirmRestock = async (req, res) => {
    try {
        const { id } = req.params;
        const { confirmedQty, brokenQty } = req.body;

        if (confirmedQty === undefined || typeof confirmedQty !== "number" || confirmedQty < 0) {
            return res.status(400).json({ message: "confirmedQty is required and must be a non-negative number" });
        }

        const restockItem = await RestockItem.findById(id);
        if (!restockItem) {
            return res.status(404).json({ message: "Restock item not found" });
        }

        if (restockItem.status === "completed") {
            return res.status(400).json({ message: "This restock item has already been completed" });
        }

        // Find main Item by sku
        const mainItem = await Item.findOne({ sku: restockItem.sku });
        if (!mainItem) {
            return res.status(404).json({ 
                message: `Item with SKU ${restockItem.sku} not found in main inventory` 
            });
        }

        // 1. Increase stock in the main Item table
        mainItem.stock += confirmedQty;
        await mainItem.save();

        // 2. If brokenQty > 0, log to BrokenProduct schema
        if (brokenQty && typeof brokenQty === "number" && brokenQty > 0) {
            await BrokenProduct.create({
                sku: restockItem.sku,
                itemName: restockItem.itemName,
                brokenQty
            });
        }

        // 3. Mark the restock task as completed and update confirmedQty
        restockItem.status = "completed";
        restockItem.confirmedQty = confirmedQty;
        await restockItem.save();

        return res.status(200).json({
            message: "Restock task confirmed successfully",
            restockItem,
            updatedStock: mainItem.stock
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getRestockItems,
    createRestockList,
    confirmRestock
};
