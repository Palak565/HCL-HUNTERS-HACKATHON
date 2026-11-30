const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    documentType: {
      type: String,
      required: true
    },
    fileName: {
      type: String,
      required: true
    },
    fileUrl: {
      type: String,
      required: true
    },
    extractedData: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    validationStatus: {
      type: String,
      enum: ["Pending", "Valid", "Invalid", "Needs Review"],
      default: "Pending"
    },
    aiFeedback: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);