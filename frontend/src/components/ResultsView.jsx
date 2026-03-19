import React, { useEffect, useState } from "react";
import { resumeAPI } from "../services/api";
import ATSScore from "./ATSScore";
import CandidateProfile from "./CandidateProfile";
import SkillsSection from "./SkillsSection";
import ImprovementsSection from "./ImprovementsSection";
import JobRoles from "./JobRoles";
import { ArrowLeft, Download, Share2, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const ResultsView = ({ resumeId, result: inlineResult, onBack }) => {
  const [data, setData] = useState(inlineResult || null);
  const [loading, setLoading] = useState(!inlineResult);

  useEffect(() => {
    if (inlineResult) {
      setData(inlineResult);
      return;
    }
    if (resumeId) {
      setLoading(true);
      resumeAPI.getById(resumeId)
        .then((res) => setData(res.data))
        .catch(() => toast.error("Failed to load resume"))
        .finally(() => setLoading(false));
    }
  }, [resumeId, inlineResult]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-t-blue-500 animate-spin" />
        <p className="text-slate-400 text-sm">Loading analysis...</p>
      </div>
    );
  }

  if (!data) return null;

  // Normalize data shape (from direct upload vs DB fetch)
  const normalized = {
    id: data.id,
    filename: data.original_name || data.filename,
    ats_score: data.ats_score,
    ats_breakdown: data.ats_breakdown,
    summary: data.summary,
    experience_level: data.experience_level,
    total_experience: data.total_experience,
    contact_info: typeof data.contact_info === "string" ? JSON.parse(data.contact_info) : data.contact_info,
    skills: typeof data.skills === "string" ? JSON.parse(data.skills) : data.skills,
    improvements: typeof data.improvements === "string" ? JSON.parse(data.improvements) : data.improvements,
    job_roles: typeof data.job_roles === "string" ? JSON.parse(data.job_roles) : data.job_roles,
    education: typeof data.education === "string" ? JSON.parse(data.education) : data.education,
    strengths: data.strengths,
    keywords_found: data.keywords_found,
    keywords_missing: data.keywords_missing,
    created_at: data.created_at,
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied!");
  };

  return (
    <div className="tab-content space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 border border-slate-700/50 bg-slate-900/40 transition-all"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>
      </div>

      {/* Banner with score hint */}
      <div className={`rounded-2xl p-5 border ${
        normalized.ats_score >= 80
          ? "bg-emerald-500/5 border-emerald-500/15"
          : normalized.ats_score >= 65
          ? "bg-blue-500/5 border-blue-500/15"
          : normalized.ats_score >= 50
          ? "bg-amber-500/5 border-amber-500/15"
          : "bg-red-500/5 border-red-500/15"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-white text-lg">
              Analysis Complete
            </h2>
            <p className="text-slate-400 text-sm mt-0.5">
              {normalized.ats_score >= 80
                ? "Excellent resume — highly ATS optimized and ready to submit."
                : normalized.ats_score >= 65
                ? "Good resume with minor improvements recommended."
                : normalized.ats_score >= 50
                ? "Average resume — several improvements could increase your chances."
                : "Needs significant improvements to pass ATS screening."}
            </p>
          </div>
          <div className={`font-display font-bold text-4xl flex-shrink-0 ${
            normalized.ats_score >= 80 ? "text-emerald-400" :
            normalized.ats_score >= 65 ? "text-blue-400" :
            normalized.ats_score >= 50 ? "text-amber-400" : "text-red-400"
          }`}>
            {normalized.ats_score}<span className="text-lg text-slate-500">/100</span>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <CandidateProfile data={normalized} />
          <ATSScore score={normalized.ats_score} breakdown={normalized.ats_breakdown} />
        </div>

        {/* Right columns (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          <SkillsSection skills={normalized.skills || {}} />
          <ImprovementsSection
            improvements={normalized.improvements}
            strengths={normalized.strengths}
            keywords_found={normalized.keywords_found}
            keywords_missing={normalized.keywords_missing}
          />
          <JobRoles jobRoles={normalized.job_roles} />
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
