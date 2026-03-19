import React from "react";
import { FileSearch, LayoutDashboard, Upload, Github } from "lucide-react";

const Header = ({ activeView, setActiveView }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="border-b border-indigo-500/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => setActiveView("upload")}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg group-hover:shadow-blue-500/30 transition-shadow duration-300">
                <FileSearch className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-bold text-white text-lg leading-none">
                  Resume<span className="gradient-text">AI</span>
                </span>
                <p className="text-[10px] text-slate-500 leading-none mt-0.5">Analyzer</p>
              </div>
            </button>

            <nav className="flex items-center gap-1">
              <button
                onClick={() => setActiveView("upload")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeView === "upload"
                    ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/25"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Analyze</span>
              </button>

              <button
                onClick={() => setActiveView("dashboard")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeView === "dashboard"
                    ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/25"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>
            </nav>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 border border-slate-700/50 hover:border-slate-600/60 bg-slate-900/40 transition-all duration-200"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
