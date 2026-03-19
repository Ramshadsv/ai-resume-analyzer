import React from "react";
import { Briefcase, CheckCircle, XCircle, TrendingUp } from "lucide-react";

const JobRoles = ({ jobRoles }) => {
  const getMatchColor = (pct) => {
    if (pct >= 80) return { bar: "#10b981", text: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" };
    if (pct >= 60) return { bar: "#3b82f6", text: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" };
    if (pct >= 40) return { bar: "#f59e0b", text: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" };
    return { bar: "#ef4444", text: "text-red-400", bg: "bg-red-500/10 border-red-500/20" };
  };

  const sorted = [...(jobRoles || [])].sort((a, b) => b.match_percentage - a.match_percentage);

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <Briefcase className="w-5 h-5 text-violet-400" />
        <h3 className="font-display font-semibold text-white">Matched Job Roles</h3>
        <span className="ml-auto font-mono text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/50">
          {sorted.length} roles
        </span>
      </div>

      <div className="space-y-4">
        {sorted.map((role, idx) => {
          const color = getMatchColor(role.match_percentage);
          return (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all duration-200 hover-lift ${color.bg}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-slate-500">#{idx + 1}</span>
                    <h4 className="font-display font-semibold text-white text-sm">{role.title}</h4>
                  </div>
                  {role.description && (
                    <p className="text-xs text-slate-400 leading-relaxed">{role.description}</p>
                  )}
                </div>
                <div className="flex-shrink-0 text-right">
                  <div className={`text-2xl font-display font-bold ${color.text}`}>
                    {role.match_percentage}%
                  </div>
                  <div className="text-xs text-slate-500">match</div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 bg-black/30 rounded-full overflow-hidden mb-4">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${role.match_percentage}%`,
                    backgroundColor: color.bar,
                    boxShadow: `0 0 8px ${color.bar}50`,
                  }}
                />
              </div>

              {/* Skills */}
              <div className="grid grid-cols-2 gap-3">
                {role.required_skills?.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-emerald-400 mb-2 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> You have
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {role.required_skills.slice(0, 4).map((skill, i) => (
                        <span
                          key={i}
                          className="skill-tag px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                      {role.required_skills.length > 4 && (
                        <span className="text-xs text-slate-500">+{role.required_skills.length - 4}</span>
                      )}
                    </div>
                  </div>
                )}

                {role.missing_skills?.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-red-400 mb-2 flex items-center gap-1">
                      <XCircle className="w-3 h-3" /> To learn
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {role.missing_skills.slice(0, 4).map((skill, i) => (
                        <span
                          key={i}
                          className="skill-tag px-2 py-0.5 rounded bg-red-500/10 text-red-300 border border-red-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                      {role.missing_skills.length > 4 && (
                        <span className="text-xs text-slate-500">+{role.missing_skills.length - 4}</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default JobRoles;
