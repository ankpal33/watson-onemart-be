const express = require("express");
const router = express.Router();
const { getSubcategories } = require("../controllers/subcategoryController");

router.get("/", getSubcategories);

module.exports = router;
