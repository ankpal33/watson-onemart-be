const path = require("path");
const fs = require("fs");

const ConversationRepository = require("../repositories/ConversationRepository");

// ---------------------------------------------------------------------------
// Config loader
// ---------------------------------------------------------------------------

// Dynamically requires a troubleshooting step array by issueType.
// Any new file dropped into the troubleshooting folder is automatically
// available — no code changes needed.
const TROUBLESHOOTING_DIR = path.join(
    __dirname,
    "../config/conversation/troubleshooting"
);

const loadSteps = (issueType) => {
    const filePath = path.join(TROUBLESHOOTING_DIR, `${issueType}.js`);

    if (!fs.existsSync(filePath)) {
        return null;
    }

    return require(filePath);
};

// ---------------------------------------------------------------------------
// Get next step
// ---------------------------------------------------------------------------

// Returns the next troubleshooting step for a conversation.
// The current position is derived from how many steps are already stored —
// no separate index field is needed.
//
// Return shape:
// {
//   done        : Boolean  — true when all steps are exhausted or already resolved
//   resolved    : Boolean  — true when a previous step was marked resolved
//   stepIndex   : Number   — 0-based position of the step being returned
//   totalSteps  : Number
//   step        : String   — prompt text to send to the client
// }
const getNextStep = (conversation) => {
    const { issueType, troubleshooting = [] } = conversation;

    const steps = loadSteps(issueType);

    // No config file exists for this issueType — signal caller to continue
    // with normal conversation flow
    if (!steps || steps.length === 0) {
        return { done: true, resolved: false, stepIndex: 0, totalSteps: 0, step: null };
    }

    // If any previously saved step was marked resolved, we are done
    const alreadyResolved = troubleshooting.some((s) => s.resolved === true);
    if (alreadyResolved) {
        return { done: true, resolved: true, stepIndex: troubleshooting.length, totalSteps: steps.length, step: null };
    }

    const nextIndex = troubleshooting.length;

    // All steps exhausted without resolution
    if (nextIndex >= steps.length) {
        return { done: true, resolved: false, stepIndex: nextIndex, totalSteps: steps.length, step: null };
    }

    return {
        done: false,
        resolved: false,
        stepIndex: nextIndex,
        totalSteps: steps.length,
        step: steps[nextIndex].step
    };
};

// ---------------------------------------------------------------------------
// Save step response
// ---------------------------------------------------------------------------

// Records the user's response for the current troubleshooting step.
// Returns the updated conversation.
const saveStepResponse = async (conversationId, stepText, response, resolved) => {
    const conversation = await ConversationRepository.findConversationById(conversationId);

    if (!conversation) {
        return null;
    }

    const stepRecord = {
        step: stepText,
        response,
        resolved,
        completedAt: new Date()
    };

    conversation.troubleshooting.push(stepRecord);
    await conversation.save();

    return conversation;
};

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

module.exports = {
    loadSteps,
    getNextStep,
    saveStepResponse
};
