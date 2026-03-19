import React, { useState } from "react";
import { Lightbulb, ChevronDown, ChevronUp, AlertTriangle, TrendingUp } from "lucide-react";

const ImprovementsSection = ({ improvements, strengths, keywords_found, keywords_missing }) => {
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [activeTab, setActiveTab] = useState("improvements");

  const sortedImprovements = [...(improvements || [])].sort((a, b) => {
    const order = { High: 0, Medium: 1, Low: 2 };
    return (order[a.priority] || 1) - (order[b.priority] || 1);
  });

  const tabs = [
    { id: "improvements", label: "Improvements", count: sortedImprovements.length },
    { id: "strengths", label: "Strengths", count: (strengths || []).length },
    { id: "keywords", label: "Keywords", count: null },
  ];

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <Lightbulb className="w-5 h-5 text-amber-400" />
        <h3 className="font-display font-semibold text-white">Analysis & Insights</h3>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-slate-900/60 p-1 rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-indigo-500/20 text-indigo-300 shadow-sm"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
            {tab.count !== null && (
              <span className="ml-1.5 text-xs opacity-60">({tab.count})</span>
            )}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {/* Improvements Tab */}
        {activeTab === "improvements" && (
          <div className="space-y-2.5">
            {sortedImprovements.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800/60 overflow-hidden transition-all duration-200 hover:border-slate-700/60"
              >
                <button
                  onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                  className="w-full flex items-start gap-3 p-4 text-left"
                >
                  <span
                    className={`mt-0.5 px-2 py-0.5 rounded text-xs font-semibold flex-shrink-0 ${
                      item.priority === "High"
                        ? "priority-high"
                        : item.priority === "Medium"
                        ? "priority-medium"
                        : "priority-low"
                    }`}
                  >
                    {item.priority}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-200 text-left">{item.category}</p>
                    <p className="text-xs text-slate-500 mt-0.5 text-left truncate">{item.issue}</p>
                  </div>
                  {expandedIdx === idx ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                  )}
                </button>

                {expandedIdx === idx && (
                  <div className="px-4 pb-4 border-t border-slate-800/40">
                    <div className="mt-3 space-y-2">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-slate-400">{item.issue}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-emerald-300/80">{item.suggestion}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Strengths Tab */}
        {activeTab === "strengths" && (
          <div className="space-y-2.5">
            {(strengths || []).map((strength, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/15"
              >
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-mono font-bold">
                  {idx + 1}
                </span>
                <p className="text-sm text-slate-300">{strength}</p>
              </div>
            ))}
          </div>
        )}

        {/* Keywords Tab */}
        {activeTab === "keywords" && (
          <div className="space-y-5">
            {/* Found */}
            <div>
              <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3">
                ✓ Found ({(keywords_found || []).length})
              </p>
              <div className="flex flex-wrap gap-2">
                {(keywords_found || []).map((kw, i) => (
                  <span
                    key={i}
                    className="skill-tag px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing */}
            <div>
              <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3">
                ✗ Missing ({(keywords_missing || []).length})
              </p>
              <div className="flex flex-wrap gap-2">
                {(keywords_missing || []).map((kw, i) => (
                  <span
                    key={i}
                    className="skill-tag px-2.5 py-1 rounded-lg bg-red-500/10 text-red-300 border border-red-500/20"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImprovementsSection;
