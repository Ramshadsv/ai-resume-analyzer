import React, { useState, useRef } from "react";
import UploadZone from "./UploadZone";
import { resumeAPI } from "../services/api";
import { Sparkles, Shield, Zap, Target } from "lucide-react";
import toast from "react-hot-toast";

const features = [
  { icon: Zap, label: "Instant Analysis", desc: "AI-powered in under 30s", color: "text-amber-400" },
  { icon: Target, label: "ATS Score", desc: "Beat applicant filters", color: "text-blue-400" },
  { icon: Sparkles, label: "AI Insights", desc: "Tailored improvements", color: "text-violet-400" },
  { icon: Shield, label: "Private & Secure", desc: "Data never shared", color: "text-emerald-400" },
];

const UploadPage = ({ onAnalysisComplete }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  // Fake progress simulation for AI processing phase
  const simulateProgress = (startAt, endAt, durationMs) => {
    return new Promise((resolve) => {
      const steps = 30;
      const stepSize = (endAt - startAt) / steps;
      const delay = durationMs / steps;
      let current = startAt;
      const interval = setInterval(() => {
        current += stepSize;
        if (current >= endAt) {
          setProgress(endAt);
          clearInterval(interval);
          resolve();
        } else {
          setProgress(Math.round(current));
        }
      }, delay);
    });
  };

  const handleUpload = async (file) => {
    setIsAnalyzing(true);
    setProgress(5);

    try {
      // Upload phase: 5 → 30%
      const progressPromise = simulateProgress(30, 90, 20000);

      const result = await resumeAPI.upload(file, (pct) => {
        const mapped = Math.round(5 + pct * 0.25);
        setProgress(mapped);
      });

      setProgress(100);
      await new Promise((r) => setTimeout(r, 400));

      toast.success("Resume analyzed successfully!", {
        style: {
          background: "#0f172a",
          color: "#f1f5f9",
          border: "1px solid rgba(99, 102, 241, 0.2)",
        },
        iconTheme: { primary: "#10b981", secondary: "#0f172a" },
      });

      onAnalysisComplete(result.data);
    } catch (err) {
      toast.error(err.message || "Analysis failed. Please try again.", {
        style: {
          background: "#0f172a",
          color: "#f1f5f9",
          border: "1px solid rgba(239, 68, 68, 0.2)",
        },
      });
    } finally {
      setIsAnalyzing(false);
      setProgress(0);
    }
  };

  return (
    <div className="tab-content">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Claude AI
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight mb-4">
          Optimize Your Resume{" "}
          <span className="gradient-text">with AI</span>
        </h1>

        <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto">
          Upload your resume and get instant ATS scoring, skill extraction, job
          role matching, and personalized improvement tips — powered by Claude AI.
        </p>
      </div>

      {/* Upload Zone */}
      <div className="flex justify-center mb-12">
        <UploadZone
          onUpload={handleUpload}
          isAnalyzing={isAnalyzing}
          progress={progress}
        />
      </div>

      {/* Features grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
        {features.map(({ icon: Icon, label, desc, color }) => (
          <div
            key={label}
            className="glass-card rounded-2xl p-4 text-center hover-lift"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-800/60 flex items-center justify-center mx-auto mb-3">
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="font-display font-semibold text-white text-sm">{label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploadPage;
