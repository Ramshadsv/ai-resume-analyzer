import React from "react";
import {
  User, Mail, Phone, MapPin, Linkedin, Github,
  GraduationCap, Briefcase, Clock, Star
} from "lucide-react";

const ResumeOverview = ({ data }) => {
  const contact = data.contact_info || {};
  const education = data.education || [];

  const levelColors = {
    Junior: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    "Mid-Level": "text-blue-400 bg-blue-500/10 border-blue-500/20",
    Senior: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    Executive: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  };

  const levelColor = levelColors[data.experience_level] || "text-slate-400 bg-slate-500/10 border-slate-500/20";

  return (
    <div className="glass-card rounded-2xl p-6">
      {/* Candidate name & level */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/30 to-violet-500/30 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
            <User className="w-6 h-6 text-indigo-300" />
          </div>
          <div>
            <h2 className="font-display font-bold text-white text-lg leading-tight">
              {contact.name || "Candidate"}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">{data.original_name || data.filename}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className={`px-3 py-1 rounded-lg text-xs font-semibold border ${levelColor}`}>
            {data.experience_level || "Unknown"}
          </span>
          {data.total_experience && (
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              {data.total_experience}
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-5 p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
          <p className="text-sm text-slate-300 leading-relaxed italic">"{data.summary}"</p>
        </div>
      )}

      {/* Contact info */}
      <div className="space-y-2 mb-5">
        {contact.email && (
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-blue-400 transition-colors group"
          >
            <Mail className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
            {contact.email}
          </a>
        )}
        {contact.phone && (
          <div className="flex items-center gap-2.5 text-sm text-slate-400">
            <Phone className="w-3.5 h-3.5 text-slate-600" />
            {contact.phone}
          </div>
        )}
        {contact.location && (
          <div className="flex items-center gap-2.5 text-sm text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-slate-600" />
            {contact.location}
          </div>
        )}
        {contact.linkedin && (
          <a
            href={contact.linkedin.startsWith("http") ? contact.linkedin : `https://${contact.linkedin}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-blue-400 transition-colors group"
          >
            <Linkedin className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
            LinkedIn Profile
          </a>
        )}
        {contact.github && (
          <a
            href={contact.github.startsWith("http") ? contact.github : `https://${contact.github}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-cyan-400 transition-colors group"
          >
            <Github className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
            GitHub Profile
          </a>
        )}
      </div>

      {/* Education */}
      {education.length > 0 && (
        <div className="pt-4 border-t border-slate-800/60">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5" />
            Education
          </p>
          <div className="space-y-2.5">
            {education.map((edu, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/40">
                <p className="text-sm font-medium text-slate-200">{edu.degree}</p>
                <p className="text-xs text-slate-400 mt-0.5">{edu.institution}</p>
                <div className="flex items-center gap-2 mt-1">
                  {edu.year && (
                    <span className="text-xs text-slate-500 font-mono">{edu.year}</span>
                  )}
                  {edu.gpa && (
                    <span className="flex items-center gap-1 text-xs text-amber-400/70 font-mono">
                      <Star className="w-3 h-3" />
                      {edu.gpa}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeOverview;
