const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const routes = require("./routes");
const { startScanner } = require("./workers/scanner");

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("backend/uploads"));
app.use("/api", routes);

startScanner();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
