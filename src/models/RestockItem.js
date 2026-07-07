const mongoose = require("mongoose");

const restockItemSchema = new mongoose.Schema(
    {
        categoryName: { type: String, required: true, trim: true },
        productName: { type: String, required: true, trim: true },
        itemName: { type: String, required: true, trim: true },
        itemSize: { type: String, trim: true },
        sku: { type: String, required: true, trim: true },
        status: { type: String, enum: ["pending", "completed"], default: "pending" },
        confirmedQty: { type: Number, default: 0 }
    },
    { timestamps: true }
);

module.exports = mongoose.model("RestockItem", restockItemSchema);
