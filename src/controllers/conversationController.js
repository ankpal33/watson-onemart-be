const ConversationService = require("../services/ConversationService");

// POST /api/conversation/start
// Android sends: { device_info: { platform, locale, app_version } }
const startConversation = async (req, res) => {
    try {
        // Accept both snake_case (Android) and camelCase
        const deviceInfo = req.body.device_info || req.body.deviceInfo;

        const result = await ConversationService.startConversation({ deviceInfo });

        return res.status(201).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// POST /api/conversation/next
// Android sends: { session_id, step_id, value }
//   session_id — the conversation _id returned by /start
//   step_id    — the step.id echoed back from the previous response
//   value      — the user's answer
const nextStep = async (req, res) => {
    try {
        // Accept both snake_case (Android) and camelCase
        const conversationId = req.body.session_id || req.body.conversationId;
        const stepId         = req.body.step_id    || req.body.stepId;
        const value          = req.body.value;

        if (!conversationId || !stepId) {
            return res.status(400).json({ message: "session_id and step_id are required" });
        }

        let result;

        if (stepId === "collect_role") {
            if (!value) {
                return res.status(400).json({ message: "value (role) is required for collect_role step" });
            }
            result = await ConversationService.submitRole(conversationId, value);

        } else if (stepId === "collect_app") {
            if (!value) {
                return res.status(400).json({ message: "value (appId) is required for collect_app step" });
            }
            result = await ConversationService.submitApp(conversationId, value);

        } else if (stepId === "collect_user_id" || stepId === "user_not_found") {
            if (!value) {
                return res.status(400).json({ message: "value (userId) is required for collect_user_id step" });
            }
            result = await ConversationService.submitUserId(conversationId, value);

        } else if (stepId === "collect_issue_type") {
            if (!value) {
                return res.status(400).json({ message: "value (issueType) is required for collect_issue_type step" });
            }
            result = await ConversationService.submitIssueType(conversationId, value);

        } else if (stepId === "troubleshooting_step") {
            if (value === undefined) {
                return res.status(400).json({ message: "value is required for troubleshooting_step" });
            }
            // Retrieve the current step text from the saved conversation
            const current = await ConversationService.getConversation(conversationId);
            if (!current) {
                return res.status(404).json({ message: "Conversation not found" });
            }
            const stepText = current.step.question;
            const resolved = value.toLowerCase() === "yes" || value === "true" || value === true;
            result = await ConversationService.submitStepResponse(conversationId, stepText, value, resolved);

        } else if (stepId === "abandon") {
            result = await ConversationService.abandonConversation(conversationId);

        } else {
            return res.status(400).json({ message: `Unknown step_id: ${stepId}` });
        }

        if (!result) {
            return res.status(404).json({ message: "Conversation not found" });
        }

        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// GET /api/conversation/:id
const getConversation = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await ConversationService.getConversation(id);

        if (!result) {
            return res.status(404).json({ message: "Conversation not found" });
        }

        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    startConversation,
    nextStep,
    getConversation
};
