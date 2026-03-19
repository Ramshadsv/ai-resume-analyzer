import React from "react";
import {
  User, Mail, Phone, MapPin, Linkedin, Github,
  Briefcase, GraduationCap, Award, Calendar
} from "lucide-react";

const CandidateProfile = ({ data }) => {
  const { contact_info, summary, experience_level, total_experience, education, filename, created_at } = data;

  const levelColors = {
    "Junior": "text-blue-400 bg-blue-500/10 border-blue-500/20",
    "Mid-Level": "text-violet-400 bg-violet-500/10 border-violet-500/20",
    "Senior": "text-amber-400 bg-amber-500/10 border-amber-500/20",
    "Executive": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  };

  const levelColor = levelColors[experience_level] || levelColors["Mid-Level"];

  return (
    <div className="glass-card rounded-2xl p-6 glow-violet">
      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/30 to-blue-500/30 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
          <User className="w-6 h-6 text-violet-300" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-display font-bold text-white text-lg truncate">
            {contact_info?.name || "Candidate"}
          </h2>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${levelColor}`}>
              {experience_level || "Professional"}
            </span>
            {total_experience && (
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Calendar className="w-3 h-3" />
                {total_experience}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-5 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/60">
          <p className="text-xs text-slate-400 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Contact details */}
      <div className="space-y-2.5 mb-5">
        {contact_info?.email && (
          <div className="flex items-center gap-2.5 text-sm">
            <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <a
              href={`mailto:${contact_info.email}`}
              className="text-slate-300 hover:text-blue-400 transition-colors truncate"
            >
              {contact_info.email}
            </a>
          </div>
        )}
        {contact_info?.phone && (
          <div className="flex items-center gap-2.5 text-sm">
            <Phone className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <span className="text-slate-300">{contact_info.phone}</span>
          </div>
        )}
        {contact_info?.location && (
          <div className="flex items-center gap-2.5 text-sm">
            <MapPin className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <span className="text-slate-300">{contact_info.location}</span>
          </div>
        )}
        {contact_info?.linkedin && (
          <div className="flex items-center gap-2.5 text-sm">
            <Linkedin className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <a
              href={contact_info.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-blue-400 transition-colors truncate"
            >
              LinkedIn Profile
            </a>
          </div>
        )}
        {contact_info?.github && (
          <div className="flex items-center gap-2.5 text-sm">
            <Github className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <a
              href={contact_info.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-blue-400 transition-colors truncate"
            >
              GitHub Profile
            </a>
          </div>
        )}
      </div>

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5" />
            Education
          </p>
          <div className="space-y-2.5">
            {education.map((edu, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-200">{edu.degree}</p>
                  <p className="text-xs text-slate-400">{edu.institution}</p>
                  {edu.year && (
                    <p className="text-xs text-slate-500 font-mono">{edu.year}</p>
                  )}
                  {edu.gpa && (
                    <p className="text-xs text-emerald-400 font-mono">GPA: {edu.gpa}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* File meta */}
      <div className="pt-4 border-t border-slate-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Briefcase className="w-3.5 h-3.5" />
            <span className="truncate max-w-[140px]">{filename}</span>
          </div>
          {created_at && (
            <span className="text-xs text-slate-600 font-mono">
              {new Date(created_at).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric"
              })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateProfile;
