const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || "resume_analyzer",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
});

const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS resumes (
        id UUID PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        original_name VARCHAR(255) NOT NULL,
        extracted_text TEXT,
        ats_score INTEGER,
        skills JSONB DEFAULT '[]',
        improvements JSONB DEFAULT '[]',
        job_roles JSONB DEFAULT '[]',
        summary TEXT,
        experience_level VARCHAR(50),
        total_experience VARCHAR(50),
        education JSONB DEFAULT '[]',
        contact_info JSONB DEFAULT '{}',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log("✅ Database tables initialized");
  } catch (err) {
    console.error("❌ Database initialization error:", err.message);
  }
};

module.exports = { pool, initDB };
