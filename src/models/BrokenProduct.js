const mongoose = require("mongoose");

const brokenProductSchema = new mongoose.Schema(
    {
        sku: { type: String, required: true, trim: true },
        itemName: { type: String, required: true, trim: true },
        brokenQty: { type: Number, required: true },
        date: { type: Date, default: Date.now }
    },
    { timestamps: true }
);

module.exports = mongoose.model("BrokenProduct", brokenProductSchema);
