import React, { useState, useCallback } from "react";
import { Toaster, toast } from "react-hot-toast";
import Header from "./components/Header";
import UploadZone from "./components/UploadZone";
import AnalysisResults from "./components/AnalysisResults";
import Dashboard from "./components/Dashboard";
import ErrorBoundary from "./components/ErrorBoundary";
import { resumeAPI } from "./services/api";
import { Sparkles, Target, Brain, Zap, Shield } from "lucide-react";

// Ambient background blobs
const Background = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 grid-bg opacity-100" />
    <div className="absolute -top-40 -left-20 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />
    <div className="absolute top-1/3 -right-20 w-80 h-80 bg-violet-600/6 rounded-full blur-3xl" />
    <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-cyan-600/5 rounded-full blur-3xl" />
  </div>
);

// Hero Upload View
const UploadView = ({ onUpload, isAnalyzing, progress }) => (
  <div className="min-h-[calc(100vh-64px)] flex flex-col">
    <div className="relative overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-4 pt-14 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Claude AI
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-5 leading-tight tracking-tight">
          Get Your Resume{" "}
          <span className="gradient-text">ATS-Ready</span>
          <br />in Seconds
        </h1>

        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Upload your PDF resume and get an instant AI analysis — ATS score, skill gaps,
          job role matches, and actionable improvements.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { icon: Target, label: "ATS Score", color: "text-blue-400" },
            { icon: Brain, label: "Skill Detection", color: "text-violet-400" },
            { icon: Zap, label: "Job Matching", color: "text-cyan-400" },
            { icon: Shield, label: "Privacy First", color: "text-emerald-400" },
          ].map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/60 border border-slate-800/60 text-sm text-slate-300">
              <Icon className={`w-4 h-4 ${color}`} />
              {label}
            </div>
          ))}
        </div>

        <UploadZone onUpload={onUpload} isAnalyzing={isAnalyzing} progress={progress} />
      </div>
    </div>

    {!isAnalyzing && (
      <div className="max-w-4xl mx-auto px-4 pb-16 mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: "01", title: "Upload PDF", desc: "Drop your resume PDF (up to 5MB). We extract all text automatically.", color: "text-blue-400", border: "border-blue-500/15" },
            { step: "02", title: "AI Analysis", desc: "Claude AI analyzes skills, experience, formatting, and ATS compatibility.", color: "text-violet-400", border: "border-violet-500/15" },
            { step: "03", title: "Get Results", desc: "Review your score, matched jobs, skill gaps, and prioritized improvements.", color: "text-cyan-400", border: "border-cyan-500/15" },
          ].map((item) => (
            <div key={item.step} className={`glass-card rounded-2xl p-5 border ${item.border}`}>
              <span className={`font-mono font-bold text-xs ${item.color} opacity-60 mb-3 block`}>STEP {item.step}</span>
              <h3 className="font-display font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

// Main App
export default function App() {
  const [view, setView] = useState("upload");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysisData, setAnalysisData] = useState(null);
  const [selectedResumeId, setSelectedResumeId] = useState(null);
  const [dashboardRefresh, setDashboardRefresh] = useState(0);

  const handleUpload = useCallback(async (file) => {
    setIsAnalyzing(true);
    setProgress(0);

    // Smooth simulated progress during AI processing
    const stages = [
      { target: 15, duration: 800 }, { target: 35, duration: 1200 },
      { target: 55, duration: 2000 }, { target: 75, duration: 3000 },
      { target: 90, duration: 5000 },
    ];
    let stageIdx = 0;
    const runStage = () => {
      if (stageIdx >= stages.length) return;
      const stage = stages[stageIdx];
      const prevTarget = stageIdx > 0 ? stages[stageIdx - 1].target : 0;
      stageIdx++;
      const steps = stage.target - prevTarget;
      const stepTime = stage.duration / steps;
      let current = prevTarget;
      const interval = setInterval(() => {
        current += 1;
        setProgress(current);
        if (current >= stage.target) { clearInterval(interval); runStage(); }
      }, stepTime);
    };
    runStage();

    try {
      const result = await resumeAPI.upload(file);
      setProgress(100);
      setTimeout(() => {
        setAnalysisData(result.data);
        setView("results");
        setIsAnalyzing(false);
        setProgress(0);
        setDashboardRefresh(n => n + 1);
        toast.success("Analysis complete!", { icon: "🎯" });
      }, 400);
    } catch (error) {
      setIsAnalyzing(false);
      setProgress(0);
      toast.error(error.message || "Analysis failed. Please try again.");
    }
  }, []);

  const handleViewResume = (id) => {
    setSelectedResumeId(id);
    setAnalysisData(null);
    setView("results");
  };

  const handleBack = () => {
    setView(selectedResumeId ? "dashboard" : "upload");
    setAnalysisData(null);
    setSelectedResumeId(null);
  };

  const handleNewAnalysis = () => {
    setView("upload");
    setAnalysisData(null);
    setSelectedResumeId(null);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Background />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0f172a", color: "#f1f5f9",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: "12px", fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
          },
        }}
      />

      <Header
        activeView={view === "results" ? (selectedResumeId ? "dashboard" : "upload") : view}
        setActiveView={(v) => { setView(v); setAnalysisData(null); setSelectedResumeId(null); }}
        resumeCount={dashboardRefresh}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorBoundary onReset={handleNewAnalysis}>
          {view === "upload" && (
            <UploadView onUpload={handleUpload} isAnalyzing={isAnalyzing} progress={progress} />
          )}
          {view === "results" && (
            <AnalysisResults
              data={analysisData}
              resumeId={selectedResumeId}
              onBack={handleBack}
              onNewAnalysis={handleNewAnalysis}
            />
          )}
          {view === "dashboard" && (
            <div className="tab-content">
              <div className="mb-6">
                <h1 className="font-display font-bold text-2xl text-white">Dashboard</h1>
                <p className="text-slate-500 text-sm mt-0.5">View and manage all analyzed resumes</p>
              </div>
              <Dashboard onViewResume={handleViewResume} refreshTrigger={dashboardRefresh} />
            </div>
          )}
        </ErrorBoundary>
      </main>
    </div>
  );
}
