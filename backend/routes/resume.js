const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  uploadResume,
  getAllResumes,
  getResumeById,
  deleteResume,
  getStats,
} = require("../controllers/resumeController");

// POST /api/resumes/upload - Upload and analyze resume
router.post("/upload", upload.single("resume"), uploadResume);

// GET /api/resumes - Get all resumes
router.get("/", getAllResumes);

// GET /api/resumes/stats - Get analytics stats
router.get("/stats", getStats);

// GET /api/resumes/:id - Get single resume
router.get("/:id", getResumeById);

// DELETE /api/resumes/:id - Delete resume
router.delete("/:id", deleteResume);

module.exports = router;
