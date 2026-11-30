const express = require("express");
const router = express.Router();

const {
  uploadDocument,
  getDocuments,
  deleteDocument
} = require("../controllers/documentController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/upload", protect, upload.single("document"), uploadDocument);
router.get("/", protect, getDocuments);
router.delete("/:id", protect, deleteDocument);

module.exports = router;
