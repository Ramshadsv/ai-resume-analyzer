import React, { useState } from "react";
import { Code2, Brain, Globe, Layers, Wrench, Database } from "lucide-react";

const skillCategories = [
  { key: "technical", label: "Technical", icon: Code2, color: "#3b82f6", bg: "bg-blue-500/10", border: "border-blue-500/20", text: "text-blue-300" },
  { key: "frameworks", label: "Frameworks", icon: Layers, color: "#8b5cf6", bg: "bg-violet-500/10", border: "border-violet-500/20", text: "text-violet-300" },
  { key: "tools", label: "Tools", icon: Wrench, color: "#06b6d4", bg: "bg-cyan-500/10", border: "border-cyan-500/20", text: "text-cyan-300" },
  { key: "databases", label: "Databases", icon: Database, color: "#10b981", bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-300" },
  { key: "languages", label: "Languages", icon: Globe, color: "#f59e0b", bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-300" },
  { key: "soft", label: "Soft Skills", icon: Brain, color: "#ec4899", bg: "bg-pink-500/10", border: "border-pink-500/20", text: "text-pink-300" },
];

const SkillsSection = ({ skills }) => {
  const [activeCategory, setActiveCategory] = useState("all");

  const allSkills = skillCategories.flatMap((cat) =>
    (skills[cat.key] || []).map((skill) => ({
      skill,
      category: cat,
    }))
  );

  const totalSkills = allSkills.length;

  const filteredSkills =
    activeCategory === "all"
      ? allSkills
      : allSkills.filter((s) => s.category.key === activeCategory);

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-blue-400" />
          <h3 className="font-display font-semibold text-white">Skills Detected</h3>
        </div>
        <span className="font-mono text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/50">
          {totalSkills} total
        </span>
      </div>

      {/* Category filter tabs */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
            activeCategory === "all"
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40"
              : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/60"
          }`}
        >
          All ({totalSkills})
        </button>
        {skillCategories.map((cat) => {
          const count = (skills[cat.key] || []).length;
          if (count === 0) return null;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                activeCategory === cat.key
                  ? `${cat.bg} ${cat.text} border ${cat.border}`
                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/60"
              }`}
            >
              <cat.icon className="w-3 h-3" />
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Skills grid */}
      <div className="flex flex-wrap gap-2">
        {filteredSkills.length > 0 ? (
          filteredSkills.map(({ skill, category }, idx) => (
            <span
              key={`${category.key}-${idx}`}
              className={`skill-tag px-3 py-1.5 rounded-lg border font-medium transition-all duration-200 hover-lift cursor-default
                ${category.bg} ${category.text} ${category.border}`}
            >
              {skill}
            </span>
          ))
        ) : (
          <p className="text-slate-500 text-sm">No skills found in this category</p>
        )}
      </div>

      {/* Category breakdown bars */}
      <div className="mt-6 pt-5 border-t border-slate-800/60">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Distribution</p>
        <div className="space-y-3">
          {skillCategories.map((cat) => {
            const count = (skills[cat.key] || []).length;
            if (count === 0) return null;
            const pct = totalSkills > 0 ? Math.round((count / totalSkills) * 100) : 0;
            return (
              <div key={cat.key}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <cat.icon className="w-3 h-3" style={{ color: cat.color }} />
                    <span className="text-slate-400">{cat.label}</span>
                  </div>
                  <span className="font-mono text-slate-500">{count}</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: cat.color,
                      transition: "width 1s ease-out",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
