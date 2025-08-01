const FileModel = require("../models/File");

const getFiles = async (_req, res) => {
  try {
    const files = await FileModel.find().sort({ uploadedAt: -1 });
    res.json(files);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { getFiles };
