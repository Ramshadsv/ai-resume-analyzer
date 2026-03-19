import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, AlertCircle, Loader2, Sparkles, CheckCircle } from "lucide-react";

const UploadZone = ({ onUpload, isAnalyzing, progress }) => {
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        onUpload(acceptedFiles[0]);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
    disabled: isAnalyzing,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
  });

  const steps = [
    { label: "Uploading PDF", threshold: 20 },
    { label: "Extracting text", threshold: 40 },
    { label: "AI analyzing skills", threshold: 60 },
    { label: "Calculating ATS score", threshold: 80 },
    { label: "Generating insights", threshold: 95 },
  ];

  const currentStep = steps.find((s) => progress <= s.threshold) || steps[steps.length - 1];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`
          relative rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer
          transition-all duration-300 group
          ${isDragActive
            ? "border-blue-500 bg-blue-500/5"
            : "border-indigo-500/30 hover:border-blue-500/60 hover:bg-blue-500/3"
          }
          ${isAnalyzing ? "cursor-not-allowed opacity-75" : ""}
        `}
      >
        <input {...getInputProps()} />

        {/* Background glow on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {isAnalyzing ? (
          <div className="relative z-10 space-y-6">
            {/* Animated loader */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-2 border-indigo-500/20" />
                <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-t-blue-500 border-r-violet-500 animate-spin" />
                <div className="absolute inset-3 w-14 h-14 rounded-full border-2 border-t-cyan-500 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
                <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-blue-400" />
              </div>
            </div>

            <div>
              <p className="font-display font-semibold text-white text-lg">
                Analyzing Your Resume
              </p>
              <p className="text-slate-400 text-sm mt-1 font-mono">{currentStep.label}...</p>
            </div>

            {/* Progress bar */}
            <div className="max-w-xs mx-auto">
              <div className="flex justify-between text-xs text-slate-500 mb-2 font-mono">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-slate-500">This usually takes 15–30 seconds</p>
          </div>
        ) : (
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-center">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
                  ${isDragActive
                    ? "bg-blue-500/20 scale-110"
                    : "bg-indigo-500/10 group-hover:bg-blue-500/15 group-hover:scale-105"
                  }`}
              >
                <Upload
                  className={`w-7 h-7 transition-colors duration-300 ${isDragActive ? "text-blue-400" : "text-indigo-400 group-hover:text-blue-400"}`}
                />
              </div>
            </div>

            <div>
              <p className="font-display font-semibold text-white text-lg">
                {isDragActive ? "Drop your resume here" : "Upload Your Resume"}
              </p>
              <p className="text-slate-400 text-sm mt-1">
                Drag & drop your PDF, or{" "}
                <span className="text-blue-400 hover:text-blue-300 cursor-pointer">browse files</span>
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                PDF only
              </span>
              <span className="w-1 h-1 bg-slate-600 rounded-full" />
              <span>Max 5MB</span>
              <span className="w-1 h-1 bg-slate-600 rounded-full" />
              <span>Instant AI analysis</span>
            </div>
          </div>
        )}
      </div>

      {/* File rejections */}
      {fileRejections.length > 0 && (
        <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            {fileRejections[0].errors.map((e) => (
              <p key={e.code} className="text-red-400 text-sm">
                {e.code === "file-invalid-type" ? "Only PDF files are accepted" :
                 e.code === "file-too-large" ? "File exceeds 5MB limit" : e.message}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Feature pills */}
      {!isAnalyzing && (
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {["Skills Detection", "ATS Score", "Job Matching", "Improvement Tips"].map((f) => (
            <span
              key={f}
              className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
            >
              {f}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadZone;
