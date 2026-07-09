const SUPPORT_FLOW = {
    STATUS: {
        ACTIVE: "active",
        COMPLETED: "completed",
        ESCALATED: "escalated",
        ABANDONED: "abandoned"
    },

    PRIORITY: {
        LOW: "low",
        MEDIUM: "medium",
        HIGH: "high",
        CRITICAL: "critical"
    },

    STEPS: {
        COLLECT_ROLE: "collect_role",
        COLLECT_APP: "collect_app",
        COLLECT_USER_ID: "collect_user_id",
        COLLECT_ISSUE_TYPE: "collect_issue_type",
        TROUBLESHOOTING_STEP: "troubleshooting_step",
        NOT_SUPPORTED: "not_supported",
        USER_NOT_FOUND: "user_not_found",
        ESCALATE: "escalate",
        COMPLETE: "complete",
        ABANDONED: "abandoned"
    }
};

module.exports = SUPPORT_FLOW;
