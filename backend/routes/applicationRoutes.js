
const express = require("express");
const router = express.Router();

const {
  createApplication,
  getApplication,
  updateApplicationStatus
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createApplication);
router.get("/", protect, getApplication);
router.put("/:id/status", protect, updateApplicationStatus);

module.exports = router;
