const ConversationRepository = require("../repositories/ConversationRepository");
const TroubleshootingService = require("./TroubleshootingService");
const User = require("../models/User");
const App = require("../models/App");

const SUPPORT_FLOW = require("../config/conversation/supportFlow");
const ROLES = require("../config/conversation/roles");
const ISSUE_TYPES = require("../config/conversation/issueTypes");

const STEPS = SUPPORT_FLOW.STEPS;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Builds the response returned to the caller.
// Shape matches the Android ConversationResponse data class:
//   id, sessionId, status, step { id, question, type, options? }
const buildResponse = (conversation, stepId, prompt, extra = {}) => ({
    id: conversation._id,
    sessionId: conversation._id,
    status: conversation.status,
    step: {
        id: stepId,
        question: prompt,
        type: stepId,
        ...extra
    }
});

const isKnownRole = (role) => Object.values(ROLES).includes(role);

const isKnownIssueType = (issueType) => Object.values(ISSUE_TYPES).includes(issueType);

// ---------------------------------------------------------------------------
// startConversation
// ---------------------------------------------------------------------------

// Creates a bare conversation document and returns the role selection step.
// No role, userId, or application is known yet.
//
// Payload fields:
//   deviceInfo
//
// Returns: { id, sessionId, status, step: { id, question, type, options } }
const startConversation = async (payload) => {
    const { deviceInfo } = payload;

    const conversation = await ConversationRepository.createConversation({
        deviceInfo,
        status: SUPPORT_FLOW.STATUS.ACTIVE,
        troubleshooting: []
    });

    return buildResponse(
        conversation,
        STEPS.COLLECT_ROLE,
        "What is your job role?",
        {
            options: [
                { label: "Associate", value: ROLES.ASSOCIATE },
                { label: "Manager",   value: ROLES.MANAGER   },
                { label: "Admin",     value: ROLES.ADMIN     }
            ]
        }
    );
};

// ---------------------------------------------------------------------------
// submitRole
// ---------------------------------------------------------------------------

// Saves the selected role and returns the list of apps available for that role.
// Apps with isSupporting: false are included in the list but flagged so the
// app can style them as disabled — the support check happens at submitApp.
//
// Returns: { id, sessionId, status, step: { id, question, type, options } }
const submitRole = async (conversationId, role) => {
    if (!isKnownRole(role)) {
        const conversation = await ConversationRepository.findConversationById(conversationId);
        if (!conversation) return null;
        return buildResponse(
            conversation,
            STEPS.COLLECT_ROLE,
            "Please select a valid role.",
            {
                options: [
                    { label: "Associate", value: ROLES.ASSOCIATE },
                    { label: "Manager",   value: ROLES.MANAGER   },
                    { label: "Admin",     value: ROLES.ADMIN     }
                ]
            }
        );
    }

    const conversation = await ConversationRepository.updateConversation(conversationId, { role });
    if (!conversation) return null;

    const apps = await App.find({ roles: role });

    return buildResponse(
        conversation,
        STEPS.COLLECT_APP,
        "Which application do you need assistance with?",
        {
            options: apps.map((app) => ({
                label:        app.name,
                value:        app.appId,
                isSupporting: app.isSupporting
            }))
        }
    );
};

// ---------------------------------------------------------------------------
// submitApp
// ---------------------------------------------------------------------------

// Saves the selected application.
// If the app is not currently supported, ends the flow with a helpdesk message.
// If supported, proceeds to userId collection.
//
// Returns: { id, sessionId, status, step }
const submitApp = async (conversationId, appId) => {
    const [app, conversation] = await Promise.all([
        App.findOne({ appId }),
        ConversationRepository.findConversationById(conversationId)
    ]);
    if (!conversation) return null;

    if (!app) {
        const roleApps = await App.find({ roles: conversation.role });
        return buildResponse(
            conversation,
            STEPS.COLLECT_APP,
            "Please select a valid application.",
            {
                options: roleApps.map((a) => ({
                    label:        a.name,
                    value:        a.appId,
                    isSupporting: a.isSupporting
                }))
            }
        );
    }

    if (!app.isSupporting) {
        const escalated = await ConversationRepository.updateConversation(conversationId, {
            application: appId,
            status: SUPPORT_FLOW.STATUS.ESCALATED
        });

        return buildResponse(
            escalated,
            STEPS.NOT_SUPPORTED,
            `We are not currently supporting ${app.label}. Please connect to the helpdesk for assistance.`
        );
    }

    const updated = await ConversationRepository.updateConversation(conversationId, {
        application: appId
    });

    return buildResponse(
        updated,
        STEPS.COLLECT_USER_ID,
        "Please enter your email address."
    );
};

// ---------------------------------------------------------------------------
// submitUserId
// ---------------------------------------------------------------------------

// Looks up the user by email in the User collection.
// If not found, re-asks. If found, saves it and proceeds to issue type.
//
// Returns: { id, sessionId, status, step }
const submitUserId = async (conversationId, userId) => {
    const conversation = await ConversationRepository.findConversationById(conversationId);
    if (!conversation) return null;

    const user = await User.findOne({ email: userId.toLowerCase().trim() }).catch(() => null);

    if (!user) {
        return buildResponse(
            conversation,
            STEPS.USER_NOT_FOUND,
            "User ID not found. Please check and enter a valid User ID."
        );
    }

    const updated = await ConversationRepository.updateConversation(conversationId, {
        userId: user._id
    });

    const app = await App.findOne({ appId: conversation.application });

    return buildResponse(
        updated,
        STEPS.COLLECT_ISSUE_TYPE,
        `Hi ${user.name}, what type of issue are you experiencing with ${app ? app.name : conversation.application}?`,
        {
            options: Object.values(ISSUE_TYPES).map((type) => ({
                label: type.charAt(0).toUpperCase() + type.slice(1),
                value: type
            }))
        }
    );
};

// ---------------------------------------------------------------------------
// submitIssueType
// ---------------------------------------------------------------------------

// Saves the issue type and description chosen by the user.
// Returns the first troubleshooting step or escalates if no config exists.
//
// Returns: { id, sessionId, status, step }
const submitIssueType = async (conversationId, issueType, issueDescription) => {
    const conversation = await ConversationRepository.findConversationById(conversationId);
    if (!conversation) return null;

    await ConversationRepository.updateConversation(conversationId, { issueType, issueDescription });
    const updated = await ConversationRepository.findConversationById(conversationId);

    if (!isKnownIssueType(issueType)) {
        const escalated = await ConversationRepository.updateConversation(conversationId, {
            status: SUPPORT_FLOW.STATUS.ESCALATED
        });
        return buildResponse(
            escalated,
            STEPS.ESCALATE,
            "This issue type is not recognised. Your conversation has been escalated to a support agent."
        );
    }

    const next = TroubleshootingService.getNextStep(updated);

    if (next.done) {
        const completed = await ConversationRepository.completeConversation(conversationId, {
            title: issueType,
            priority: SUPPORT_FLOW.PRIORITY.MEDIUM,
            resolvedByAiden: false
        });
        return buildResponse(
            completed,
            STEPS.COMPLETE,
            "No troubleshooting steps are available for this issue. Your conversation has been recorded."
        );
    }

    return buildResponse(
        updated,
        STEPS.TROUBLESHOOTING_STEP,
        next.step,
        { stepIndex: next.stepIndex, totalSteps: next.totalSteps }
    );
};

// ---------------------------------------------------------------------------
// submitStepResponse
// ---------------------------------------------------------------------------

// Records the user's answer for the current troubleshooting step.
// If resolved → completes. If not and more steps → next step. If exhausted → escalate.
//
// Returns: { id, sessionId, status, step }
const submitStepResponse = async (conversationId, stepText, response, resolved) => {
    const saved = await TroubleshootingService.saveStepResponse(
        conversationId, stepText, response, resolved
    );
    if (!saved) return null;

    if (resolved) {
        const completed = await ConversationRepository.completeConversation(conversationId, {
            title: saved.issueType,
            priority: SUPPORT_FLOW.PRIORITY.LOW,
            resolvedByAiden: true
        });
        return buildResponse(
            completed,
            STEPS.COMPLETE,
            "Great — the issue has been resolved. Your conversation has been saved."
        );
    }

    const next = TroubleshootingService.getNextStep(saved);

    if (next.done) {
        const escalated = await ConversationRepository.updateConversation(conversationId, {
            status: SUPPORT_FLOW.STATUS.ESCALATED
        });
        return buildResponse(
            escalated,
            STEPS.ESCALATE,
            "All troubleshooting steps have been completed without resolving the issue. Your conversation has been escalated to a support agent."
        );
    }

    return buildResponse(
        saved,
        STEPS.TROUBLESHOOTING_STEP,
        next.step,
        { stepIndex: next.stepIndex, totalSteps: next.totalSteps }
    );
};

// ---------------------------------------------------------------------------
// getConversation
// ---------------------------------------------------------------------------

// Reconstructs current state from saved data and returns the correct next step.
//
// Returns: { id, sessionId, status, step }
const getConversation = async (conversationId) => {
    const conversation = await ConversationRepository.findConversationById(conversationId);
    if (!conversation) return null;

    const { status, role, application, userId, issueType } = conversation;

    if (status === SUPPORT_FLOW.STATUS.COMPLETED) {
        return buildResponse(conversation, STEPS.COMPLETE, "This conversation has already been completed.");
    }
    if (status === SUPPORT_FLOW.STATUS.ESCALATED) {
        return buildResponse(conversation, STEPS.ESCALATE, "This conversation has been escalated to a support agent.");
    }
    if (status === SUPPORT_FLOW.STATUS.ABANDONED) {
        return buildResponse(conversation, STEPS.ABANDONED, "This conversation was abandoned.");
    }

    if (!role) {
        return buildResponse(conversation, STEPS.COLLECT_ROLE, "What is your job role?", {
            options: [
                { label: "Associate", value: ROLES.ASSOCIATE },
                { label: "Manager",   value: ROLES.MANAGER   },
                { label: "Admin",     value: ROLES.ADMIN     }
            ]
        });
    }

    if (!application) {
        const apps = await App.find({ roles: role });
        return buildResponse(conversation, STEPS.COLLECT_APP, "Which application do you need assistance with?", {
            options: apps.map((app) => ({
                label: app.name, value: app.appId, isSupporting: app.isSupporting
            }))
        });
    }

    if (!userId) {
        return buildResponse(conversation, STEPS.COLLECT_USER_ID, "Please enter your User ID.");
    }

    if (!issueType) {
        const app = await App.findOne({ appId: application });
        return buildResponse(conversation, STEPS.COLLECT_ISSUE_TYPE,
            `What type of issue are you experiencing with ${app ? app.name : application}?`,
            {
                options: Object.values(ISSUE_TYPES).map((type) => ({
                    label: type.charAt(0).toUpperCase() + type.slice(1),
                    value: type
                }))
            }
        );
    }

    const next = TroubleshootingService.getNextStep(conversation);
    if (next.done) {
        return buildResponse(conversation, STEPS.COMPLETE, "All troubleshooting steps have been completed.");
    }

    return buildResponse(
        conversation,
        STEPS.TROUBLESHOOTING_STEP,
        next.step,
        { stepIndex: next.stepIndex, totalSteps: next.totalSteps }
    );
};

// ---------------------------------------------------------------------------
// abandonConversation
// ---------------------------------------------------------------------------

const abandonConversation = async (conversationId) => {
    const conversation = await ConversationRepository.updateConversation(conversationId, {
        status: SUPPORT_FLOW.STATUS.ABANDONED
    });
    if (!conversation) return null;
    return buildResponse(conversation, STEPS.ABANDONED, "The conversation has been abandoned.");
};

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

module.exports = {
    startConversation,
    submitRole,
    submitApp,
    submitUserId,
    submitIssueType,
    submitStepResponse,
    getConversation,
    abandonConversation
};
