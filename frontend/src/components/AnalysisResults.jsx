import React, { useState, useEffect } from "react";
import { ArrowLeft, Download, RefreshCw } from "lucide-react";
import ATSScore from "./ATSScore";
import SkillsSection from "./SkillsSection";
import ImprovementsSection from "./ImprovementsSection";
import JobRoles from "./JobRoles";
import ResumeOverview from "./ResumeOverview";
import { resumeAPI } from "../services/api";
import { exportResumeReport } from "../services/exportReport";
import toast from "react-hot-toast";

const AnalysisResults = ({ data: initialData, resumeId, onBack, onNewAnalysis }) => {
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(!initialData && !!resumeId);

  useEffect(() => {
    if (!initialData && resumeId) {
      resumeAPI.getById(resumeId)
        .then((res) => setData(res.data))
        .catch(() => toast.error("Failed to load resume"))
        .finally(() => setLoading(false));
    }
  }, [resumeId, initialData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-full border-2 border-t-blue-500 border-indigo-500/20 animate-spin mx-auto" />
          <p className="text-slate-400 text-sm">Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "skills", label: "Skills" },
    { id: "improvements", label: "Improvements" },
    { id: "jobs", label: "Job Roles" },
  ];

  return (
    <div className="space-y-6 tab-content">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Back
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              exportResumeReport(data);
              toast.success("Report opened — use Print → Save as PDF", {
                style: { background: "#0f172a", color: "#e2e8f0", border: "1px solid rgba(99,102,241,0.2)" },
              });
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-slate-800/60 text-slate-300 border border-slate-700/40 hover:bg-slate-700/60 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            Export PDF
          </button>
          <button
            onClick={onNewAnalysis}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/25 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            New Analysis
          </button>
        </div>
      </div>

      {/* Mobile tab nav */}
      <div className="flex gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/40 lg:hidden">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-2 rounded-lg text-xs font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-indigo-500/20 text-indigo-300"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-6">
        {/* Left column */}
        <div className="lg:col-span-4 space-y-5">
          <ResumeOverview data={data} />
          <ATSScore
            score={data.ats_score}
            breakdown={data.ats_breakdown}
          />
        </div>

        {/* Right columns */}
        <div className="lg:col-span-8 space-y-5">
          <SkillsSection skills={data.skills || {}} />
          <ImprovementsSection
            improvements={data.improvements}
            strengths={data.strengths}
            keywords_found={data.keywords_found}
            keywords_missing={data.keywords_missing}
          />
          <JobRoles jobRoles={data.job_roles} />
        </div>
      </div>

      {/* Mobile layout (tabbed) */}
      <div className="lg:hidden tab-content">
        {activeTab === "overview" && (
          <div className="space-y-5">
            <ResumeOverview data={data} />
            <ATSScore score={data.ats_score} breakdown={data.ats_breakdown} />
          </div>
        )}
        {activeTab === "skills" && <SkillsSection skills={data.skills || {}} />}
        {activeTab === "improvements" && (
          <ImprovementsSection
            improvements={data.improvements}
            strengths={data.strengths}
            keywords_found={data.keywords_found}
            keywords_missing={data.keywords_missing}
          />
        )}
        {activeTab === "jobs" && <JobRoles jobRoles={data.job_roles} />}
      </div>
    </div>
  );
};

export default AnalysisResults;
