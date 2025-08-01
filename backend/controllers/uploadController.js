const FileModel = require("../models/File");
const { addJob } = require("../queues/scanQueue");

const uploadFile = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const newFile = await FileModel.create({
      filename: file.originalname,
      path: file.path,
    });

    addJob({ fileId: newFile._id.toString(), filePath: file.path });

    res.status(201).json({ message: "File uploaded", file: newFile });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { uploadFile };
