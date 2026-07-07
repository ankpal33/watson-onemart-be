const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        icon: { type: String },
        subcategory: { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory", required: true }
    });

module.exports = mongoose.model("Product", productSchema);
