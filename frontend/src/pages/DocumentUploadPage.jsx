import React, { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Trash2,
  Sparkles,
  ArrowLeft,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { useDispute } from "../context/DisputeContext";
import { analyzeDispute } from "../api/client";
import PrivacyBanner from "../components/PrivacyBanner";
import LoadingAnalysis from "../components/LoadingAnalysis";

const ALLOWED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".webp", ".txt"];
const MAX_FILE_MB = 10;
const MAX_FILES = 6;

export default function DocumentUploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [validationError, setValidationError] = useState("");

  const {
    complaintForm,
    uploadedFiles,
    setUploadedFiles,
    setAnalysisResult,
    isAnalyzing,
    setIsAnalyzing,
    analysisError,
    setAnalysisError,
    loadSampleComplaint,
    loadSampleEvidenceFiles,
  } = useDispute();

  const validateAndAddFiles = (incomingList) => {
    setValidationError("");
    const incoming = Array.from(incomingList || []);
    const combined = [...uploadedFiles];

    for (const file of incoming) {
      if (combined.length >= MAX_FILES) {
        setValidationError(`Maximum ${MAX_FILES} files can be uploaded per analysis.`);
        break;
      }
      const lowerName = file.name.toLowerCase();
      const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
      if (!validExt) {
        setValidationError(
          `Unsupported file "${file.name}". Allowed: PDF, PNG, JPG, JPEG, WEBP, TXT.`
        );
        continue;
      }
      if (file.size === 0) {
        setValidationError(`File "${file.name}" is empty.`);
        continue;
      }
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setValidationError(`File "${file.name}" exceeds the ${MAX_FILE_MB} MB limit.`);
        continue;
      }
      const duplicate = combined.some(
        (existing) => existing.name === file.name && existing.size === file.size
      );
      if (!duplicate) {
        combined.push(file);
      }
    }

    setUploadedFiles(combined);
  };

  const removeFile = (index) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleLoadFullSample = () => {
    if (complaintForm.complaintText.trim().length < 15) {
      loadSampleComplaint();
    }
    loadSampleEvidenceFiles();
    setValidationError("");
  };

  const handleAnalyze = async () => {
    setAnalysisError("");
    if (complaintForm.complaintText.trim().length < 15) {
      setAnalysisError("Please enter your complaint description first (at least 15 characters).");
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeDispute(complaintForm, uploadedFiles);
      setAnalysisResult(result);
      navigate("/dashboard");
    } catch (err) {
      setAnalysisError(err.message || "Failed to analyze dispute. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <LoadingAnalysis />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Step 2 of 2 • Smart Document Upload
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
            Upload Supporting Evidence
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Attach invoices, receipts, warranty cards, PDFs, damaged product photos, or support
            chat screenshots.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadFullSample}
          className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          Attach Sample Evidence Files
        </button>
      </div>

      <PrivacyBanner />

      {/* Drag and Drop Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          validateAndAddFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`mt-6 cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
          dragActive
            ? "border-emerald-600 bg-emerald-50"
            : "border-slate-300 bg-white hover:border-emerald-500 hover:bg-slate-50"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.webp,.txt"
          onChange={(e) => {
            validateAndAddFiles(e.target.files);
            e.target.value = "";
          }}
          className="hidden"
        />
        <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-800 flex items-center justify-center mx-auto mb-3">
          <UploadCloud className="w-6 h-6" />
        </div>
        <p className="text-base font-semibold text-navy-900">
          Drag & drop files here, or <span className="text-emerald-700 underline">browse</span>
        </p>
        <p className="text-xs text-slate-500 mt-1.5">
          Supported: PDF, PNG, JPG, WEBP, TXT • Up to {MAX_FILES} files • Max {MAX_FILE_MB} MB each
        </p>
      </div>

      {/* Uploaded File List */}
      {uploadedFiles.length > 0 && (
        <div className="card-surface p-5 mt-6">
          <h2 className="text-sm font-bold text-navy-900 mb-3">
            Attached Evidence ({uploadedFiles.length}/{MAX_FILES})
          </h2>
          <ul className="divide-y divide-slate-100">
            {uploadedFiles.map((file, idx) => {
              const isImage = file.type.startsWith("image/");
              return (
                <li
                  key={`${file.name}-${idx}`}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-navy-700 shrink-0">
                      {isImage ? (
                        <ImageIcon className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-navy-900 truncate">{file.name}</p>
                      <p className="text-xs text-slate-500">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    aria-label={`Remove ${file.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Case Readiness Preview */}
      <div className="card-surface p-5 mt-6 bg-slate-50">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-slate-600 uppercase">Complaint Summary</span>
          <Link to="/submit" className="text-xs font-semibold text-emerald-700 hover:underline">
            Edit Details
          </Link>
        </div>
        {complaintForm.complaintText.trim() ? (
          <p className="text-sm text-slate-700 line-clamp-3">{complaintForm.complaintText}</p>
        ) : (
          <p className="text-sm text-amber-700">
            No complaint description entered yet. Go back to Step 1 or click "Attach Sample Evidence
            Files" to try a sample case.
          </p>
        )}
      </div>

      {(validationError || analysisError) && (
        <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-rose-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Unable to proceed</p>
            <p className="mt-0.5">{validationError || analysisError}</p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          to="/submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Complaint
        </Link>

        <button
          type="button"
          onClick={handleAnalyze}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-sm transition-colors"
        >
          <ShieldCheck className="w-4 h-4" />
          Analyze Dispute with Gemini AI
        </button>
      </div>
    </div>
  );
}
