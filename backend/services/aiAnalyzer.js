const Groq = require("groq-sdk");

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const analyzeResume = async (resumeText) => {
  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 4000,
    messages: [
      {
        role: "system",
        content: "You are an expert ATS resume analyst. Always respond with valid JSON only. No markdown, no code blocks, no extra text. Just pure JSON."
      },
      {
        role: "user",
        content: `Analyze this resume and return a JSON object with exactly these fields:
{
  "ats_score": <integer 0-100>,
  "summary": "<2-3 sentence summary>",
  "experience_level": "<Junior|Mid-Level|Senior|Executive>",
  "total_experience": "<e.g. 4 years>",
  "contact_info": {
    "name": "<name or null>",
    "email": "<email or null>",
    "phone": "<phone or null>",
    "location": "<location or null>",
    "linkedin": "<url or null>",
    "github": "<url or null>"
  },
  "skills": {
    "technical": ["skill1"],
    "soft": ["skill1"],
    "languages": ["lang1"],
    "frameworks": ["fw1"],
    "tools": ["tool1"],
    "databases": ["db1"]
  },
  "education": [
    {
      "degree": "<degree>",
      "institution": "<school>",
      "year": "<year>",
      "gpa": "<gpa or null>"
    }
  ],
  "improvements": [
    {
      "category": "<category>",
      "priority": "<High|Medium|Low>",
      "issue": "<issue>",
      "suggestion": "<suggestion>"
    }
  ],
  "job_roles": [
    {
      "title": "<job title>",
      "match_percentage": <0-100>,
      "required_skills": ["skill1"],
      "missing_skills": ["skill1"],
      "description": "<one sentence>"
    }
  ],
  "ats_breakdown": {
    "keywords_score": <0-100>,
    "formatting_score": <0-100>,
    "skills_score": <0-100>,
    "experience_score": <0-100>,
    "education_score": <0-100>
  },
  "strengths": ["strength1"],
  "keywords_found": ["keyword1"],
  "keywords_missing": ["keyword1"]
}

Resume:
${resumeText}`
      }
    ]
  });

  try {
    const text = response.choices[0].message.content;
    const cleaned = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (error) {
    throw new Error(`AI analysis failed: ${error.message}`);
  }
};

module.exports = { analyzeResume };
