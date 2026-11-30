const Document = require("../models/DocumentSchema");

// Upload Document
exports.uploadDocument = async (req, res) => {
  try {
    const { documentType } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a document"
      });
    }

    const document = await Document.create({
      userId: req.user.id,
      documentType,
      fileName: req.file.originalname,
      fileUrl: req.file.path
    });

    res.status(201).json({
      message: "Document uploaded successfully",
      document
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User Documents
exports.getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      userId: req.user.id
    });

    res.status(200).json(documents);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Document
exports.deleteDocument = async (req, res) => {
  try {
    const document = await Document.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    res.status(200).json({
      message: "Document deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};