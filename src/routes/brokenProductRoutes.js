const express = require("express");
const router = express.Router();
const {
    getBrokenProducts,
    logBrokenProduct
} = require("../controllers/brokenProductController");

router.get("/", getBrokenProducts);
router.post("/", logBrokenProduct);

module.exports = router;
