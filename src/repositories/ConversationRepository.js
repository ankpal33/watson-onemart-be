const Conversation = require("../models/Conversation");

// Insert a new conversation document
const createConversation = async (data) => {
    const conversation = await Conversation.create(data);
    return conversation;
};

// Find a single conversation by its _id
const findConversationById = async (id) => {
    const conversation = await Conversation.findById(id);
    return conversation;
};

// Apply a partial update to a conversation by its _id
const updateConversation = async (id, updates) => {
    const conversation = await Conversation.findByIdAndUpdate(
        id,
        { $set: updates },
        { new: true, runValidators: true }
    );
    return conversation;
};

// Mark a conversation as completed and persist a summary
const completeConversation = async (id, summary) => {
    const conversation = await Conversation.findByIdAndUpdate(
        id,
        {
            $set: {
                status: "completed",
                summary
            }
        },
        { new: true, runValidators: true }
    );
    return conversation;
};

// Permanently remove a conversation by its _id
const deleteConversation = async (id) => {
    const conversation = await Conversation.findByIdAndDelete(id);
    return conversation;
};

module.exports = {
    createConversation,
    findConversationById,
    updateConversation,
    completeConversation,
    deleteConversation
};
