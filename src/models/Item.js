const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        size: { type: String, trim: true },
        sku: { type: String, required: true, unique: true, trim: true },
        stock: { type: Number, required: true, default: 0 },
        threshold: { type: Number, required: true, default: 0 },
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true }
    });

module.exports = mongoose.model("Item", itemSchema);
