const mongoose = require("mongoose");

const troubleshootingStepSchema = new mongoose.Schema(
    {
        step: { type: String },
        response: { type: String },
        resolved: { type: Boolean },
        completedAt: { type: Date }
    },
    { _id: false }
);

const conversationSchema = new mongoose.Schema(
    {
        status: { type: String },

        role: { type: String },

        application: { type: String },

        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

        issueType: { type: String },

        issueDescription: { type: String },

        deviceInfo: {
            manufacturer: { type: String },
            model: { type: String },
            androidVersion: { type: String },
            applicationVersion: { type: String },
            networkType: { type: String },
            storeId: { type: String },
            locale: { type: String }
        },

        troubleshooting: [troubleshootingStepSchema],

        summary: {
            title: { type: String },
            priority: { type: String },
            resolvedByAiden: { type: Boolean }
        },

        ticketId: { type: String },

        metadata: { type: mongoose.Schema.Types.Mixed }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Conversation", conversationSchema);
