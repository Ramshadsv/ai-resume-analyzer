import React, { useEffect, useState } from "react";
import { TrendingUp, Target, Award } from "lucide-react";

const ATSScore = ({ score, breakdown }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const increment = score / 60;
      const interval = setInterval(() => {
        current += increment;
        if (current >= score) {
          setAnimatedScore(score);
          clearInterval(interval);
        } else {
          setAnimatedScore(Math.floor(current));
        }
      }, 16);
      return () => clearInterval(interval);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  const getScoreColor = (s) => {
    if (s >= 80) return { ring: "#10b981", text: "text-emerald-400", bg: "bg-emerald-400/10", label: "Excellent" };
    if (s >= 65) return { ring: "#3b82f6", text: "text-blue-400", bg: "bg-blue-400/10", label: "Good" };
    if (s >= 50) return { ring: "#f59e0b", text: "text-amber-400", bg: "bg-amber-400/10", label: "Average" };
    return { ring: "#ef4444", text: "text-red-400", bg: "bg-red-400/10", label: "Needs Work" };
  };

  const scoreColor = getScoreColor(score);
  const circumference = 2 * Math.PI * 54;
  const dashOffset = circumference - (animatedScore / 100) * circumference;

  const breakdownItems = breakdown
    ? [
        { label: "Keywords", value: breakdown.keywords_score, color: "#3b82f6" },
        { label: "Formatting", value: breakdown.formatting_score, color: "#8b5cf6" },
        { label: "Skills", value: breakdown.skills_score, color: "#06b6d4" },
        { label: "Experience", value: breakdown.experience_score, color: "#10b981" },
        { label: "Education", value: breakdown.education_score, color: "#f59e0b" },
      ]
    : [];

  return (
    <div className="glass-card rounded-2xl p-6 glow-blue">
      <div className="flex items-center gap-2 mb-6">
        <Target className="w-5 h-5 text-blue-400" />
        <h3 className="font-display font-semibold text-white">ATS Score</h3>
      </div>

      {/* Main Score Ring */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative w-36 h-36">
          <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
            {/* Background ring */}
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke="rgba(99, 102, 241, 0.1)"
              strokeWidth="8"
            />
            {/* Score ring */}
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke={scoreColor.ring}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{
                transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
                filter: `drop-shadow(0 0 8px ${scoreColor.ring}60)`,
              }}
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`font-display font-bold text-3xl ${scoreColor.text}`}>
              {animatedScore}
            </span>
            <span className="text-slate-500 text-xs">/ 100</span>
          </div>
        </div>

        <div className={`mt-3 px-4 py-1.5 rounded-full text-sm font-semibold ${scoreColor.bg} ${scoreColor.text} border border-current/20`}>
          {scoreColor.label}
        </div>
      </div>

      {/* Breakdown */}
      {breakdownItems.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Score Breakdown</p>
          {breakdownItems.map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-400">{item.label}</span>
                <span className="font-mono text-slate-300">{item.value}%</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor: item.color,
                    boxShadow: `0 0 6px ${item.color}60`,
                    transitionDelay: "0.3s",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ATSScore;
