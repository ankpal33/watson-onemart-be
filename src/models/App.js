const mongoose = require("mongoose");

const appSchema = new mongoose.Schema(
    {
        appId: { type: String, required: true, unique: true, trim: true },

        name: { type: String, required: true, trim: true },

        isSupporting: { type: Boolean, default: true },

        roles: [{ type: String, enum: ["associate", "manager", "admin"] }]
    },
    { timestamps: true }
);

module.exports = mongoose.model("App", appSchema);
