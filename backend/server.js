const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./init/database");
const resumeRoutes = require("./routes/resumeRoutes");

dotenv.config(); // Load env vars

const app = express();
app.use(cors());
app.use(express.json());

async function startServer() {
  try {
    // ✅ Wait for DB to connect before setting up routes
    await connectDB();

    app.use("/api/resume", resumeRoutes);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
