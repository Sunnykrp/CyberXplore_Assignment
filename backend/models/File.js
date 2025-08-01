const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema({
  filename: String,
  path: String,
  status: { type: String, default: "pending" },
  uploadedAt: { type: Date, default: Date.now },
  scannedAt: { type: Date, default: null },
  result: { type: String, default: null },
});

module.exports = mongoose.model("File", FileSchema);
