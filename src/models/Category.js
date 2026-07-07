const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        icon: { type: String },
        color: { type: String },
        bgColor: { type: String },
        description: { type: String }
    });

module.exports = mongoose.model("Category", categorySchema);