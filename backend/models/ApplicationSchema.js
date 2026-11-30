const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    documents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document"
      }
    ],
    status: {
      type: String,
      enum: [
        "Submitted",
        "Under Review",
        "Approved",
        "Rejected",
        "Action Required"
      ],
      default: "Submitted"
    },
    remarks: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
