const express = require("express");
const router = express.Router();
const { getApps } = require("../controllers/appController");

router.get("/", getApps);

module.exports = router;
