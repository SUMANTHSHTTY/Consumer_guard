import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Mail,
  Copy,
  Check,
  Download,
  RefreshCw,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { useDispute } from "../context/DisputeContext";
import { regenerateLetter } from "../api/client";
import { downloadComplaintPdf } from "../utils/pdfGenerator";
import LanguageSelector from "../components/LanguageSelector";

export default function LetterGeneratorPage() {
  const { analysisResult, setAnalysisResult, complaintForm, updateFormField } = useDispute();

  const [mode, setMode] = useState("letter"); // "letter" | "email"
  const [tone, setTone] = useState(
    analysisResult?.complaint_letter?.tone || complaintForm.tone || "professional"
  );
  const [language, setLanguage] = useState(
    analysisResult?.complaint_letter?.language || complaintForm.language || "English"
  );
  const [consumerName, setConsumerName] = useState(complaintForm.consumerName || "[Your Full Name]");
  const [consumerContact, setConsumerContact] = useState(
    complaintForm.consumerContact || "[Your Phone / Email]"
  );
  const [consumerAddress, setConsumerAddress] = useState(
    complaintForm.consumerAddress || "[Your City / Address]"
  );
  const [desiredOutcome, setDesiredOutcome] = useState(
    complaintForm.desiredOutcome || analysisResult?.recommended_resolution || ""
  );

  const [subjectLine, setSubjectLine] = useState(
    analysisResult?.complaint_letter?.subject_line || ""
  );
  const [formalLetter, setFormalLetter] = useState(
    analysisResult?.complaint_letter?.formal_letter || ""
  );
  const [emailVersion, setEmailVersion] = useState(
    analysisResult?.complaint_letter?.email_version || ""
  );

  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (analysisResult?.complaint_letter) {
      setSubjectLine(analysisResult.complaint_letter.subject_line || "");
      setFormalLetter(analysisResult.complaint_letter.formal_letter || "");
      setEmailVersion(analysisResult.complaint_letter.email_version || "");
      setTone(analysisResult.complaint_letter.tone || "professional");
      setLanguage(analysisResult.complaint_letter.language || "English");
    }
  }, [analysisResult]);

  if (!analysisResult) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="card-surface p-10">
          <FileText className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-navy-900 mb-2">
            Complaint Letter Generator
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Run a dispute analysis first so ConsumerGuard AI can generate a personalized complaint
            letter and email grounded in your extracted dates and invoice facts.
          </p>
          <Link
            to="/submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
          >
            Start Dispute Analysis
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const activeBody = mode === "letter" ? formalLetter : emailVersion;

  const handleRegenerate = async () => {
    setError("");
    setLoading(true);
    try {
      const updated = await regenerateLetter({
        analysis_context: {
          complaint_category: analysisResult.complaint_category,
          complaint_summary: analysisResult.complaint_summary,
          extracted_info: analysisResult.extracted_info,
          warranty_assessment: analysisResult.warranty_assessment,
          timeline: analysisResult.timeline,
          recommended_resolution: analysisResult.recommended_resolution,
        },
        language,
        tone,
        consumer_name: consumerName,
        consumer_contact: consumerContact,
        consumer_address: consumerAddress,
        desired_outcome: desiredOutcome,
      });

      setSubjectLine(updated.subject_line);
      setFormalLetter(updated.formal_letter);
      setEmailVersion(updated.email_version);
      updateFormField("language", language);
      updateFormField("tone", tone);
      setAnalysisResult((prev) => (prev ? { ...prev, complaint_letter: updated } : prev));
    } catch (err) {
      setError(err.message || "Failed to regenerate letter.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    const fullText = mode === "email" ? `Subject: ${subjectLine}\n\n${emailVersion}` : formalLetter;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    downloadComplaintPdf({
      subjectLine,
      letterText: activeBody,
      productName: analysisResult.extracted_info?.product_name,
      companyName: analysisResult.extracted_info?.brand_or_company,
      language,
    });
  };

  const mailtoHref = `mailto:?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(
    emailVersion
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
            AI Complaint Letter & Email Generator
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Customize tone, language, and sender details, then copy, email, or export as PDF.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="text-sm font-semibold text-emerald-700 hover:underline self-start"
        >
          ← Back to AI Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Sidebar */}
        <div className="card-surface p-6 space-y-5 h-fit">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
              Output Format
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("letter")}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  mode === "letter"
                    ? "bg-navy-900 text-white border-navy-900"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Formal Letter
              </button>
              <button
                type="button"
                onClick={() => setMode("email")}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  mode === "email"
                    ? "bg-navy-900 text-white border-navy-900"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                Email Format
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
              Tone Selection
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["polite", "professional", "firm"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`capitalize px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                    tone === t
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
              Language
            </label>
            <LanguageSelector value={language} onChange={setLanguage} disabled={loading} />
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200">
            <p className="text-xs font-bold uppercase text-slate-500">Sender Details</p>
            <input
              type="text"
              value={consumerName}
              onChange={(e) => setConsumerName(e.target.value)}
              placeholder="Your Name"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={consumerContact}
              onChange={(e) => setConsumerContact(e.target.value)}
              placeholder="Phone / Email"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={consumerAddress}
              onChange={(e) => setConsumerAddress(e.target.value)}
              placeholder="City / Address"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              value={desiredOutcome}
              onChange={(e) => setDesiredOutcome(e.target.value)}
              placeholder="Desired outcome"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={handleRegenerate}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Regenerating with Gemini..." : "Regenerate with Gemini"}
          </button>

          {error && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Letter Editor & Export */}
        <div className="card-surface p-6 lg:col-span-2 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="text-xs text-slate-500">
              Editable draft • Review placeholders before sending
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-navy-900 text-xs font-semibold transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>

              {mode === "email" && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-navy-900 text-xs font-semibold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Open Email App
                </a>
              )}

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-3 flex-1">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Subject Line
              </label>
              <input
                type="text"
                value={subjectLine}
                onChange={(e) => setSubjectLine(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-navy-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {mode === "letter" ? "Formal Complaint Letter" : "Email Body"}
              </label>
              <textarea
                rows={18}
                value={activeBody}
                onChange={(e) =>
                  mode === "letter"
                    ? setFormalLetter(e.target.value)
                    : setEmailVersion(e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm leading-relaxed text-slate-800 font-normal focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
