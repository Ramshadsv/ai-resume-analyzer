import React, { useEffect, useState, useCallback } from "react";
import { resumeAPI } from "../services/api";
import {
  LayoutDashboard, FileText, TrendingUp, Award, Trash2,
  Eye, RefreshCw, BarChart3, Plus
} from "lucide-react";
import toast from "react-hot-toast";

const StatCard = ({ label, value, icon: Icon, color, subtitle }) => (
  <div className="glass-card rounded-2xl p-5 hover-lift">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      {subtitle && <span className="text-xs text-slate-500 font-mono">{subtitle}</span>}
    </div>
    <p className="font-display font-bold text-2xl text-white">{value ?? "—"}</p>
    <p className="text-xs text-slate-400 mt-0.5">{label}</p>
  </div>
);

const ScoreBadge = ({ score }) => {
  if (score === null || score === undefined) return <span className="text-slate-500 text-sm">—</span>;
  const color =
    score >= 80 ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" :
    score >= 65 ? "text-blue-400 bg-blue-500/10 border-blue-500/20" :
    score >= 50 ? "text-amber-400 bg-amber-500/10 border-amber-500/20" :
    "text-red-400 bg-red-500/10 border-red-500/20";
  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${color}`}>
      {score}
    </span>
  );
};

const Dashboard = ({ onViewResume, onNewUpload }) => {
  const [resumes, setResumes] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [resumesRes, statsRes] = await Promise.all([
        resumeAPI.getAll(),
        resumeAPI.getStats(),
      ]);
      setResumes(resumesRes.data || []);
      setStats(statsRes.data || null);
    } catch (err) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Delete this resume analysis?")) return;
    setDeletingId(id);
    try {
      await resumeAPI.delete(id);
      setResumes((prev) => prev.filter((r) => r.id !== id));
      toast.success("Resume deleted");
    } catch (err) {
      toast.error("Failed to delete resume");
    } finally {
      setDeletingId(null);
    }
  };

  const levelColor = (level) => ({
    "Junior": "text-blue-400 bg-blue-500/10 border-blue-500/20",
    "Mid-Level": "text-violet-400 bg-violet-500/10 border-violet-500/20",
    "Senior": "text-amber-400 bg-amber-500/10 border-amber-500/20",
    "Executive": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  }[level] || "text-slate-400 bg-slate-500/10 border-slate-500/20");

  return (
    <div className="space-y-8 tab-content">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Manage and review all analyzed resumes</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={fetchData} disabled={loading}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-400 hover:text-slate-200 border border-slate-700/50 hover:border-slate-600 bg-slate-900/40 transition-all duration-200">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button onClick={onNewUpload}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-200 shadow-lg shadow-blue-500/20">
            <Plus className="w-4 h-4" />
            New Analysis
          </button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Analyzed" value={stats.total_resumes} icon={FileText} color="bg-blue-500/10 text-blue-400" />
          <StatCard label="Avg ATS Score" value={stats.avg_ats_score ? `${stats.avg_ats_score}` : "—"} icon={BarChart3} color="bg-violet-500/10 text-violet-400" subtitle="out of 100" />
          <StatCard label="High Performers" value={stats.excellent_count} icon={Award} color="bg-emerald-500/10 text-emerald-400" subtitle="score >= 80" />
          <StatCard label="Need Improvement" value={stats.needs_work_count} icon={TrendingUp} color="bg-amber-500/10 text-amber-400" subtitle="score < 60" />
        </div>
      )}

      <div>
        <div className="flex items-center gap-2 mb-4">
          <LayoutDashboard className="w-4 h-4 text-slate-400" />
          <h2 className="font-display font-semibold text-white text-sm">Analyzed Resumes</h2>
          <span className="font-mono text-xs text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded">{resumes.length}</span>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (<div key={i} className="glass-card rounded-2xl p-5 shimmer h-20" />))}
          </div>
        ) : resumes.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-800/60 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 text-slate-500" />
            </div>
            <p className="font-display font-semibold text-slate-300 mb-1">No resumes yet</p>
            <p className="text-sm text-slate-500 mb-5">Upload your first resume to get started</p>
            <button onClick={onNewUpload}
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all duration-200">
              Analyze Resume
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {resumes.map((resume) => (
              <div key={resume.id} onClick={() => onViewResume(resume.id)}
                className="glass-card rounded-2xl p-5 cursor-pointer hover:border-indigo-500/30 transition-all duration-200 group hover-lift">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-slate-200 text-sm truncate">
                        {resume.contact_info?.name || resume.original_name}
                      </p>
                      {resume.experience_level && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border flex-shrink-0 ${levelColor(resume.experience_level)}`}>
                          {resume.experience_level}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">
                      {resume.summary ? resume.summary.slice(0, 90) + (resume.summary.length > 90 ? "..." : "") : resume.original_name}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <ScoreBadge score={resume.ats_score} />
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button onClick={(e) => { e.stopPropagation(); onViewResume(resume.id); }}
                        className="p-1.5 rounded-lg hover:bg-blue-500/15 text-slate-500 hover:text-blue-400 transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={(e) => handleDelete(resume.id, e)} disabled={deletingId === resume.id}
                        className="p-1.5 rounded-lg hover:bg-red-500/15 text-slate-500 hover:text-red-400 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-xs text-slate-600 font-mono hidden sm:block">
                      {new Date(resume.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
