# 🎯 ResumeAI — AI-Powered Resume Analyzer

![ResumeAI](https://img.shields.io/badge/ResumeAI-ATS%20Analyzer-6366f1?style=for-the-badge)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)](https://reactjs.org)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=flat&logo=node.js)](https://nodejs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14-4169E1?style=flat&logo=postgresql)](https://postgresql.org)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat)](LICENSE)

**Upload your resume PDF → Get instant AI analysis → Land your dream job**

---

## 📌 What is ResumeAI?

ResumeAI is a full-stack web application that uses **Groq AI (LLaMA 3.3 70B)** to analyze resumes and help job seekers improve their chances of getting hired. Simply upload your PDF resume and within seconds get a comprehensive analysis.

---

## ✨ Features

- 🎯 **ATS Score** — 0 to 100 compatibility score with detailed breakdown
- 🧠 **Skill Detection** — Auto identifies technical, framework, tool, database, language and soft skills
- 💼 **Job Role Matching** — Matches your resume to relevant job titles with percentage match
- 💡 **Improvement Suggestions** — Prioritized High, Medium, Low actionable tips
- 🔑 **Keyword Analysis** — Shows found vs missing ATS keywords
- 📊 **Dashboard** — History of all analyzed resumes with statistics
- 📥 **PDF Export** — Download a full professional analysis report
- 📱 **Responsive UI** — Works on desktop and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Tailwind CSS, Lucide Icons, Axios |
| Backend | Node.js, Express.js, Multer, pdf-parse |
| Database | PostgreSQL |
| AI Engine | Groq (LLaMA 3.3 70B) |
| Containerization | Docker + Docker Compose |

---

## 📁 Project Structure
```
ai-resume-analyzer/
├── backend/
│   ├── config/
│   │   └── database.js              # PostgreSQL connection + auto table creation
│   ├── controllers/
│   │   └── resumeController.js      # Upload, analyze, CRUD handlers
│   ├── middleware/
│   │   └── upload.js                # Multer PDF upload config
│   ├── routes/
│   │   └── resume.js                # REST API route definitions
│   ├── services/
│   │   ├── aiAnalyzer.js            # Groq AI integration
│   │   └── pdfExtractor.js          # PDF text extraction
│   ├── server.js                    # Express entry point
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── UploadZone.jsx
│   │   │   ├── AnalysisResults.jsx
│   │   │   ├── ResumeOverview.jsx
│   │   │   ├── ATSScore.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── ImprovementsSection.jsx
│   │   │   ├── JobRoles.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── ErrorBoundary.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── exportReport.js
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
│
├── database/
│   └── schema.sql
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## ⚙️ Local Setup

### Prerequisites

| Tool | Version | Download |
|---|---|---|
| Node.js | v18+ | https://nodejs.org |
| PostgreSQL | v14+ | https://postgresql.org/download |
| Git | Latest | https://git-scm.com |
| Groq API Key | Free | https://console.groq.com |

---

### Step 1 — Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-resume-analyzer.git
cd ai-resume-analyzer
```

### Step 2 — Create PostgreSQL Database
```bash
sudo -u postgres psql
```

Inside psql:
```sql
CREATE DATABASE resume_analyzer;
CREATE USER resume_user WITH PASSWORD 'mypassword';
GRANT ALL PRIVILEGES ON DATABASE resume_analyzer TO resume_user;
\q
```

### Step 3 — Configure Backend Environment
```bash
cd backend
cp .env.example .env
nano .env
```
```env
PORT=5000
GROQ_API_KEY=gsk_your_groq_api_key_here

DB_HOST=localhost
DB_PORT=5432
DB_NAME=resume_analyzer
DB_USER=postgres
DB_PASSWORD=your_postgres_password

FRONTEND_URL=http://localhost:3000
```

> 🔑 Get your free Groq API key at https://console.groq.com

### Step 4 — Configure Frontend Environment
```bash
cd ../frontend
cp .env.example .env
```
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 5 — Install Dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### Step 6 — Start the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

Expected output:
```
✅ Database tables initialized
🚀 AI Resume Analyzer API running on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
```

Open **http://localhost:3000** 🎉

---

## 🐳 Docker Setup
```bash
cp .env.example .env
# Add your GROQ_API_KEY to .env

docker compose up --build
```

App runs at **http://localhost:3000**

---

## 🔌 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/resumes/upload` | Upload and analyze PDF |
| GET | `/resumes` | Get all resumes |
| GET | `/resumes/stats` | Get statistics |
| GET | `/resumes/:id` | Get single resume |
| DELETE | `/resumes/:id` | Delete resume |

---

## 🔧 Troubleshooting

| Problem | Solution |
|---|---|
| `password authentication failed` | Run `ALTER USER postgres WITH PASSWORD 'mypassword';` in psql |
| `Could not extract sufficient text` | Use a text-based PDF not a scanned image |
| `429 Too Many Requests` | Wait a few minutes or check your API quota |
| `CORS error` | Check `FRONTEND_URL=http://localhost:3000` in backend `.env` |
| `Port already in use` | Change `PORT=5001` in `.env` |
| `Module not found` | Run `npm install` in both backend and frontend folders |

---

## 🤝 Contributing
```bash
# Fork the repo on GitHub
git clone https://github.com/YOUR_USERNAME/ai-resume-analyzer.git
git checkout -b feature/your-feature-name
git add .
git commit -m "Add: your feature description"
git push origin feature/your-feature-name
# Open a Pull Request on GitHub
```

---

## 📄 License

MIT License — free to use, modify and distribute.

---

<div align="center">
⭐ If this project helped you, please give it a star on GitHub! ⭐
</div>
