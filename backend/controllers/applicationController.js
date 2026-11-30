
const Application = require("../models/ApplicationSchema");
const Document = require("../models/DocumentSchema");

exports.createApplication = async (req, res) => {
  try {
    const documents = await Document.find({
      userId: req.user.id
    });

    const application = await Application.create({
      userId: req.user.id,
      documents: documents.map(doc => doc._id),
      status: "Submitted"
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Application
exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findOne({
      userId: req.user.id
    }).populate("documents");

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json(application);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Application Status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id },
      { status, remarks },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json({
      message: "Application updated successfully",
      application
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
