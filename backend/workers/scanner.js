const fs = require("fs");
const { getNextJob, hasJobs } = require("../queues/scanQueue");
const FileModel = require("../models/File");

const DANGEROUS_KEYWORDS = ["rm -rf", "eval", "bitcoin"];

const startScanner = () => {
  setInterval(async () => {
    if (!hasJobs()) return;

    const job = getNextJob();
    if (!job) return;

    const { fileId, filePath } = job;

    const delay = Math.random() * 3000 + 2000;
    await new Promise((res) => setTimeout(res, delay));

    let isInfected = false;

    try {
      const content = fs.readFileSync(filePath, "utf-8");
      isInfected = DANGEROUS_KEYWORDS.some((kw) => content.includes(kw));
    } catch {
      // Ignore binary read error
    }

    await FileModel.findByIdAndUpdate(fileId, {
      status: "scanned",
      result: isInfected ? "infected" : "clean",
      scannedAt: new Date(),
    });

    console.log(`🦠 Scan complete for ${filePath}: ${isInfected ? "INFECTED" : "CLEAN"}`);
  }, 3000);
};

module.exports = { startScanner };
