const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const path = require("path");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Resume = require("../models/Resume"); // adjust path if needed

const router = express.Router();

// Allowed file types
const allowedMimeTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

// Multer config: store in memory, not disk
const storage = multer.memoryStorage();
const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only resume files (PDF, DOC, DOCX) are allowed."), false);
};
const upload = multer({ storage, fileFilter });

// --- /analyze route ---
router.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const ext = path.extname(req.file.originalname).toLowerCase();
    let resumeText = "";

    // Store in MongoDB
    const userId = req.user?.id || "guest-user"; // Replace with real user ID from auth
    const newResume = new Resume({
      userId,
      fileName: req.file.originalname,
      fileData: req.file.buffer,
      contentType: req.file.mimetype
    });
    await newResume.save();

    // Extract text
    if (ext === ".pdf") {
      const data = await pdfParse(req.file.buffer);
      resumeText = data.text;
    } else {
      resumeText = "DOC/DOCX parsing not implemented. Please upload a PDF.";
    }

    const jobRole = req.body.jobRole?.trim();

    const prompt = `
You are a professional resume reviewer and recruiter.

Please analyze the following resume and provide a detailed report with:

1. Strengths
2. Weaknesses
3. Suggestions for improvement
4. ATS (Applicant Tracking System) compatibility
5. Overall Score (out of 10)
${jobRole ? `6. Relevance to the role of "${jobRole}": Highlight matched and missing skills.` : ""}

Resume:
${resumeText}
`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const aiOutput = result.response.text();

    res.json({ analysis: aiOutput });
  } catch (error) {
    console.error("Error during analysis:", error);
    res.status(500).json({ error: "Something went wrong during resume analysis." });
  }
});

// --- /skills-gap route ---
router.post("/skills-gap", upload.single("resume"), async (req, res) => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const ext = path.extname(req.file.originalname).toLowerCase();
    let resumeText = "";

    // Store in MongoDB
    const userId = req.user?.id || "guest-user"; 
    const newResume = new Resume({
      userId,
      fileName: req.file.originalname,
      fileData: req.file.buffer,
      contentType: req.file.mimetype
    });
    await newResume.save();

    if (ext === ".pdf") {
      const data = await pdfParse(req.file.buffer);
      resumeText = data.text;
    } else {
      resumeText = "DOC/DOCX parsing not implemented. Please upload a PDF.";
    }

    const jobRole = req.body.jobRole?.trim();
    if (!jobRole) {
      return res.status(400).json({ error: "Target job role is required." });
    }

    const prompt = `
You are an AI career advisor. Based on the following resume, identify skill gaps for the target role of "${jobRole}".

Respond with:
- Skills the candidate already has
- Important missing skills for the job
- Tools or technologies not mentioned
- Suggestions to close the gap (courses, certifications, etc.)

Resume:
${resumeText}
`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const aiOutput = result.response.text();

    res.json({ analysis: aiOutput });
  } catch (error) {
    console.error("Error during skill gap analysis:", error);
    res.status(500).json({ error: "Something went wrong during skill gap analysis." });
  }
});

module.exports = router;
