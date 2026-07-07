const express = require("express");
const router = express.Router();
const {
    getRestockItems,
    createRestockList,
    confirmRestock
} = require("../controllers/restockController");

router.get("/", getRestockItems);
router.post("/", createRestockList);
router.patch("/:id/confirm", confirmRestock);

module.exports = router;
