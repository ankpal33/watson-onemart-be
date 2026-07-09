const express = require("express");
const router = express.Router();
const {
    startConversation,
    nextStep,
    getConversation
} = require("../controllers/conversationController");

router.post("/start", startConversation);
router.post("/next", nextStep);
router.get("/:id", getConversation);

module.exports = router;
