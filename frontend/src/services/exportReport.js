/**
 * exportReport.js
 * Generates a styled HTML resume analysis report and triggers a PDF-like download.
 * Uses the browser's print-to-PDF capability via window.print().
 */

const getPriorityColor = (priority) => {
  if (priority === "High") return "#ef4444";
  if (priority === "Medium") return "#f59e0b";
  return "#10b981";
};

const getScoreColor = (score) => {
  if (score >= 80) return "#10b981";
  if (score >= 65) return "#3b82f6";
  if (score >= 50) return "#f59e0b";
  return "#ef4444";
};

const getScoreLabel = (score) => {
  if (score >= 80) return "Excellent";
  if (score >= 65) return "Good";
  if (score >= 50) return "Average";
  return "Needs Work";
};

export const exportResumeReport = (data) => {
  const contact = data.contact_info || {};
  const skills = data.skills || {};
  const allSkills = [
    ...(skills.technical || []),
    ...(skills.frameworks || []),
    ...(skills.tools || []),
    ...(skills.databases || []),
  ];

  const scoreColor = getScoreColor(data.ats_score);
  const scoreLabel = getScoreLabel(data.ats_score);
  const breakdown = data.ats_breakdown || {};
  const improvements = (data.improvements || []).slice(0, 8);
  const jobRoles = (data.job_roles || []).slice(0, 5);
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>Resume Analysis Report – ${contact.name || "Candidate"}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: #fff;
      color: #1e293b;
      font-size: 13px;
      line-height: 1.6;
    }

    .page { max-width: 900px; margin: 0 auto; padding: 48px 40px; }

    /* Header */
    .report-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding-bottom: 24px;
      border-bottom: 2px solid #e2e8f0;
      margin-bottom: 32px;
    }
    .logo { display: flex; align-items: center; gap: 10px; }
    .logo-icon {
      width: 42px; height: 42px;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      color: white; font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px;
    }
    .logo-text { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 20px; color: #0f172a; }
    .logo-sub { font-size: 11px; color: #94a3b8; font-family: 'JetBrains Mono', monospace; margin-top: 2px; }
    .report-meta { text-align: right; }
    .report-meta p { font-size: 12px; color: #64748b; }
    .report-meta .candidate-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; color: #0f172a; }

    /* Score hero */
    .score-section {
      display: grid;
      grid-template-columns: 180px 1fr;
      gap: 32px;
      background: linear-gradient(135deg, #f8faff 0%, #f3f0ff 100%);
      border: 1px solid #e0e7ff;
      border-radius: 16px;
      padding: 28px;
      margin-bottom: 32px;
    }
    .score-ring-wrap { text-align: center; }
    .score-circle {
      width: 110px; height: 110px;
      border-radius: 50%;
      border: 8px solid #e2e8f0;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      margin: 0 auto 8px;
      position: relative;
    }
    .score-number {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 32px;
      line-height: 1;
    }
    .score-denom { font-size: 11px; color: #94a3b8; font-family: 'JetBrains Mono', monospace; }
    .score-label-badge {
      display: inline-block;
      padding: 3px 12px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
    }
    .breakdown-bars { flex: 1; }
    .breakdown-bars h3 { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; margin-bottom: 12px; color: #0f172a; }
    .bar-row { margin-bottom: 10px; }
    .bar-label { display: flex; justify-content: space-between; font-size: 12px; color: #475569; margin-bottom: 4px; }
    .bar-track { height: 6px; background: #e2e8f0; border-radius: 3px; overflow: hidden; }
    .bar-fill { height: 100%; border-radius: 3px; }

    /* Section */
    .section { margin-bottom: 28px; }
    .section-title {
      font-family: 'Syne', sans-serif;
      font-size: 15px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 14px;
      padding-bottom: 8px;
      border-bottom: 1px solid #f1f5f9;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .section-title .dot {
      width: 8px; height: 8px;
      border-radius: 2px;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      flex-shrink: 0;
    }

    /* Profile */
    .profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .profile-item { display: flex; gap: 6px; align-items: center; font-size: 12px; color: #475569; }
    .profile-label { color: #94a3b8; font-size: 11px; min-width: 70px; }

    /* Skills */
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
    .skill-chip {
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 11px;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 500;
    }

    /* Summary box */
    .summary-box {
      background: #f8faff;
      border-left: 3px solid #3b82f6;
      border-radius: 0 8px 8px 0;
      padding: 12px 16px;
      font-style: italic;
      color: #475569;
      font-size: 13px;
      line-height: 1.7;
      margin-bottom: 20px;
    }

    /* Improvements */
    .improvement-item {
      display: flex;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
    }
    .priority-badge {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 4px;
      white-space: nowrap;
      align-self: flex-start;
      margin-top: 2px;
      font-family: 'JetBrains Mono', monospace;
    }
    .improvement-content { flex: 1; }
    .improvement-category { font-weight: 600; color: #1e293b; margin-bottom: 2px; font-size: 12px; }
    .improvement-issue { color: #64748b; font-size: 12px; margin-bottom: 4px; }
    .improvement-suggestion { color: #059669; font-size: 12px; }
    .suggestion-label { color: #94a3b8; font-size: 11px; margin-right: 4px; }

    /* Job roles */
    .job-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-bottom: 8px;
    }
    .job-match-pct {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 20px;
      min-width: 52px;
      text-align: center;
    }
    .job-title { font-weight: 600; color: #0f172a; font-size: 13px; margin-bottom: 3px; }
    .job-desc { color: #64748b; font-size: 11px; }
    .job-skills { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
    .job-skill-tag { font-size: 10px; font-family: 'JetBrains Mono', monospace; padding: 2px 7px; border-radius: 4px; }

    /* Keywords */
    .keywords-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .kw-list { display: flex; flex-wrap: wrap; gap: 5px; }
    .kw-tag { font-size: 11px; font-family: 'JetBrains Mono', monospace; padding: 3px 8px; border-radius: 5px; }
    .kw-found { background: #dcfce7; color: #15803d; }
    .kw-missing { background: #fee2e2; color: #dc2626; }

    /* Footer */
    .report-footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: #94a3b8;
    }
    .footer-brand { font-family: 'Syne', sans-serif; font-weight: 700; color: #64748b; }

    @media print {
      .page { padding: 24px; }
      body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    }
  </style>
</head>
<body>
<div class="page">

  <!-- Header -->
  <div class="report-header">
    <div class="logo">
      <div class="logo-icon">R</div>
      <div>
        <div class="logo-text">ResumeAI</div>
        <div class="logo-sub">ATS Analyzer Report</div>
      </div>
    </div>
    <div class="report-meta">
      <div class="candidate-name">${contact.name || "Resume Analysis"}</div>
      <p>${data.experience_level || ""} ${data.total_experience ? `· ${data.total_experience}` : ""}</p>
      <p style="margin-top:4px">Generated ${date}</p>
    </div>
  </div>

  <!-- ATS Score -->
  <div class="score-section">
    <div class="score-ring-wrap">
      <div class="score-circle" style="border-color: ${scoreColor}20;">
        <div class="score-number" style="color:${scoreColor}">${data.ats_score}</div>
        <div class="score-denom">/ 100</div>
      </div>
      <div class="score-label-badge" style="background:${scoreColor}15;color:${scoreColor}">
        ${scoreLabel}
      </div>
      <div style="font-size:11px;color:#94a3b8;margin-top:8px">ATS Score</div>
    </div>

    <div class="breakdown-bars">
      <h3>Score Breakdown</h3>
      ${[
        { label: "Keywords", value: breakdown.keywords_score, color: "#3b82f6" },
        { label: "Formatting", value: breakdown.formatting_score, color: "#8b5cf6" },
        { label: "Skills", value: breakdown.skills_score, color: "#06b6d4" },
        { label: "Experience", value: breakdown.experience_score, color: "#10b981" },
        { label: "Education", value: breakdown.education_score, color: "#f59e0b" },
      ].map(b => `
        <div class="bar-row">
          <div class="bar-label"><span>${b.label}</span><span style="font-family:'JetBrains Mono',monospace">${b.value ?? "—"}%</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${b.value ?? 0}%;background:${b.color}"></div></div>
        </div>
      `).join("")}
    </div>
  </div>

  <!-- Summary -->
  ${data.summary ? `
  <div class="section">
    <div class="section-title"><span class="dot"></span>Professional Summary</div>
    <div class="summary-box">"${data.summary}"</div>
  </div>` : ""}

  <!-- Profile -->
  <div class="section">
    <div class="section-title"><span class="dot"></span>Contact Information</div>
    <div class="profile-grid">
      ${contact.email ? `<div class="profile-item"><span class="profile-label">Email</span>${contact.email}</div>` : ""}
      ${contact.phone ? `<div class="profile-item"><span class="profile-label">Phone</span>${contact.phone}</div>` : ""}
      ${contact.location ? `<div class="profile-item"><span class="profile-label">Location</span>${contact.location}</div>` : ""}
      ${contact.linkedin ? `<div class="profile-item"><span class="profile-label">LinkedIn</span>${contact.linkedin}</div>` : ""}
      ${contact.github ? `<div class="profile-item"><span class="profile-label">GitHub</span>${contact.github}</div>` : ""}
    </div>
  </div>

  <!-- Skills -->
  ${allSkills.length > 0 ? `
  <div class="section">
    <div class="section-title"><span class="dot"></span>Technical Skills (${allSkills.length} detected)</div>
    <div class="skills-wrap">
      ${(skills.technical || []).map(s => `<span class="skill-chip" style="background:#eff6ff;color:#1d4ed8">${s}</span>`).join("")}
      ${(skills.frameworks || []).map(s => `<span class="skill-chip" style="background:#f5f3ff;color:#6d28d9">${s}</span>`).join("")}
      ${(skills.tools || []).map(s => `<span class="skill-chip" style="background:#ecfeff;color:#0e7490">${s}</span>`).join("")}
      ${(skills.databases || []).map(s => `<span class="skill-chip" style="background:#ecfdf5;color:#065f46">${s}</span>`).join("")}
    </div>
  </div>` : ""}

  <!-- Improvements -->
  ${improvements.length > 0 ? `
  <div class="section">
    <div class="section-title"><span class="dot"></span>Improvement Suggestions</div>
    ${improvements.map(imp => `
      <div class="improvement-item">
        <div class="priority-badge" style="background:${getPriorityColor(imp.priority)}15;color:${getPriorityColor(imp.priority)}">${imp.priority}</div>
        <div class="improvement-content">
          <div class="improvement-category">${imp.category}</div>
          <div class="improvement-issue">${imp.issue}</div>
          <div class="improvement-suggestion"><span class="suggestion-label">→ Fix:</span>${imp.suggestion}</div>
        </div>
      </div>
    `).join("")}
  </div>` : ""}

  <!-- Job Roles -->
  ${jobRoles.length > 0 ? `
  <div class="section">
    <div class="section-title"><span class="dot"></span>Matched Job Roles</div>
    ${jobRoles.map(role => `
      <div class="job-item">
        <div class="job-match-pct" style="color:${getScoreColor(role.match_percentage)}">${role.match_percentage}%</div>
        <div style="flex:1">
          <div class="job-title">${role.title}</div>
          ${role.description ? `<div class="job-desc">${role.description}</div>` : ""}
          <div class="job-skills">
            ${(role.required_skills || []).slice(0,4).map(s => `<span class="job-skill-tag" style="background:#ecfdf5;color:#065f46">${s}</span>`).join("")}
            ${(role.missing_skills || []).slice(0,3).map(s => `<span class="job-skill-tag" style="background:#fee2e2;color:#dc2626">${s}</span>`).join("")}
          </div>
        </div>
      </div>
    `).join("")}
  </div>` : ""}

  <!-- Keywords -->
  ${(data.keywords_found?.length || data.keywords_missing?.length) ? `
  <div class="section">
    <div class="section-title"><span class="dot"></span>Keyword Analysis</div>
    <div class="keywords-grid">
      <div>
        <div style="font-size:11px;font-weight:600;color:#15803d;margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em">✓ Found (${(data.keywords_found||[]).length})</div>
        <div class="kw-list">${(data.keywords_found||[]).map(k=>`<span class="kw-tag kw-found">${k}</span>`).join("")}</div>
      </div>
      <div>
        <div style="font-size:11px;font-weight:600;color:#dc2626;margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em">✗ Missing (${(data.keywords_missing||[]).length})</div>
        <div class="kw-list">${(data.keywords_missing||[]).map(k=>`<span class="kw-tag kw-missing">${k}</span>`).join("")}</div>
      </div>
    </div>
  </div>` : ""}

  <!-- Footer -->
  <div class="report-footer">
    <span class="footer-brand">ResumeAI</span>
    <span>Powered by Claude AI · ${date}</span>
    <span>Confidential – For candidate use only</span>
  </div>

</div>
</body>
</html>`;

  // Open in new window and trigger print dialog
  const win = window.open("", "_blank", "width=1000,height=800");
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
  }, 800);
};
