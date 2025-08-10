const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  userId: String, // Link to authenticated user
  fileName: String,
  fileData: Buffer, // Binary data
  contentType: String
});

module.exports = mongoose.model("Resume", resumeSchema);
