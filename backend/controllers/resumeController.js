const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const { pool } = require("../config/database");
const { extractTextFromPDF } = require("../services/pdfExtractor");
const { analyzeResume } = require("../services/aiAnalyzer");

// Upload and analyze resume
const uploadResume = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No PDF file uploaded" });
  }

  const resumeId = uuidv4();
  const filePath = req.file.path;

  try {
    // Step 1: Extract text from PDF
    const { text, pages } = await extractTextFromPDF(filePath);

    if (!text || text.trim().length < 50) {
      fs.unlinkSync(filePath);
      return res.status(400).json({
        error: "Could not extract sufficient text from PDF. Please ensure the PDF contains readable text.",
      });
    }

    // Step 2: Analyze with AI
    const analysis = await analyzeResume(text);

    // Step 3: Save to PostgreSQL
    const query = `
      INSERT INTO resumes (
        id, filename, original_name, extracted_text,
        ats_score, skills, improvements, job_roles,
        summary, experience_level, total_experience,
        education, contact_info
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *
    `;

    const values = [
      resumeId,
      req.file.filename,
      req.file.originalname,
      text,
      analysis.ats_score,
      JSON.stringify(analysis.skills),
      JSON.stringify(analysis.improvements),
      JSON.stringify(analysis.job_roles),
      analysis.summary,
      analysis.experience_level,
      analysis.total_experience,
      JSON.stringify(analysis.education),
      JSON.stringify(analysis.contact_info),
    ];

    const result = await pool.query(query, values);
    const savedResume = result.rows[0];

    // Clean up uploaded file
    fs.unlinkSync(filePath);

    res.status(201).json({
      success: true,
      message: "Resume analyzed successfully",
      data: {
        id: savedResume.id,
        filename: savedResume.original_name,
        ats_score: savedResume.ats_score,
        experience_level: savedResume.experience_level,
        total_experience: savedResume.total_experience,
        summary: savedResume.summary,
        contact_info: savedResume.contact_info,
        skills: savedResume.skills,
        improvements: savedResume.improvements,
        job_roles: savedResume.job_roles,
        education: savedResume.education,
        ats_breakdown: analysis.ats_breakdown,
        strengths: analysis.strengths,
        keywords_found: analysis.keywords_found,
        keywords_missing: analysis.keywords_missing,
        created_at: savedResume.created_at,
        pages,
      },
    });
  } catch (error) {
    // Clean up file on error
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    console.error("Resume upload error:", error);
    res.status(500).json({
      error: error.message || "Failed to analyze resume",
    });
  }
};

// Get all resumes
const getAllResumes = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, original_name, ats_score, experience_level, 
       total_experience, summary, contact_info, created_at 
       FROM resumes ORDER BY created_at DESC LIMIT 50`
    );

    res.json({
      success: true,
      count: result.rowCount,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single resume by ID
const getResumeById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM resumes WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Resume not found" });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete resume
const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM resumes WHERE id = $1 RETURNING id", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Resume not found" });
    }

    res.json({ success: true, message: "Resume deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get analytics/stats
const getStats = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_resumes,
        AVG(ats_score)::INTEGER as avg_ats_score,
        MAX(ats_score) as highest_score,
        MIN(ats_score) as lowest_score,
        COUNT(CASE WHEN ats_score >= 80 THEN 1 END) as excellent_count,
        COUNT(CASE WHEN ats_score >= 60 AND ats_score < 80 THEN 1 END) as good_count,
        COUNT(CASE WHEN ats_score < 60 THEN 1 END) as needs_work_count
      FROM resumes
    `);

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  uploadResume,
  getAllResumes,
  getResumeById,
  deleteResume,
  getStats,
};
