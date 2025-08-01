const express = require("express");
const multer = require("multer");
const { uploadFile } = require("../controllers/uploadController");
const { getFiles } = require("../controllers/fileController");

const router = express.Router();
const upload = multer({ dest: "backend/uploads/", limits: { fileSize: 5 * 1024 * 1024 } });

router.post("/upload", upload.single("file"), uploadFile);
router.get("/files", getFiles);

module.exports = router;
