import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  CalendarClock,
  ListChecks,
  Scale,
  ArrowRight,
  CheckSquare,
  Square,
  Loader2,
  Info,
} from "lucide-react";
import { useDispute } from "../context/DisputeContext";
import { translateAnalysis } from "../api/client";
import StatusBadge from "../components/StatusBadge";
import LanguageSelector from "../components/LanguageSelector";

function getSeverityVariant(sev) {
  if (sev === "High") return "red";
  if (sev === "Medium") return "amber";
  return "emerald";
}

function getCoverageVariant(status) {
  if (status === "Likely Covered") return "emerald";
  if (status === "Partially Covered") return "amber";
  if (status === "Likely Excluded") return "red";
  return "slate";
}

function getPriorityVariant(priority) {
  if (priority === "High") return "red";
  if (priority === "Medium") return "amber";
  return "navy";
}

export default function DashboardPage() {
  const {
    analysisResult,
    setAnalysisResult,
    checkedEvidence,
    toggleEvidenceItem,
    updateFormField,
  } = useDispute();
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState("");

  if (!analysisResult) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="card-surface p-10">
          <ShieldCheck className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-navy-900 mb-2">No Analysis Generated Yet</h1>
          <p className="text-sm text-slate-600 mb-6">
            Submit your consumer complaint and optional documents first so Gemini AI can build your
            personalized resolution dashboard.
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

  const handleLanguageSwitch = async (newLang) => {
    if (newLang === analysisResult.language) return;
    setTranslateError("");
    setTranslating(true);
    try {
      const translated = await translateAnalysis(analysisResult, newLang);
      setAnalysisResult(translated);
      updateFormField("language", newLang);
    } catch (err) {
      setTranslateError(err.message || "Translation failed.");
    } finally {
      setTranslating(false);
    }
  };

  const {
    complaint_category,
    severity,
    complaint_summary,
    extracted_info,
    warranty_assessment,
    missing_evidence,
    timeline,
    recommended_resolution,
    action_plan,
    uncertainty_and_disclaimers,
    applicable_rights_summary,
    escalation_channels,
    model_used,
    language,
    analyzed_files,
    disclaimer,
  } = analysisResult;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Executive Header */}
      <div className="card-surface p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge label={complaint_category} variant="navy" />
              <StatusBadge label={`Severity: ${severity}`} variant={getSeverityVariant(severity)} />
              <StatusBadge
                label={warranty_assessment.coverage_status}
                variant={getCoverageVariant(warranty_assessment.coverage_status)}
              />
              {model_used && <StatusBadge label={`Model: ${model_used}`} variant="slate" />}
            </div>
            <h1 className="text-2xl font-bold text-navy-900">AI Dispute Resolution Dashboard</h1>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              {complaint_summary}
            </p>
            {analyzed_files?.length > 0 && (
              <p className="text-xs text-slate-500">
                Analyzed files: {analyzed_files.join(", ")}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <LanguageSelector
                value={language || "English"}
                onChange={handleLanguageSwitch}
                disabled={translating}
              />
              {translating && <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />}
            </div>

            <Link
              to="/letter"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
            >
              <FileText className="w-4 h-4" />
              Open Complaint Letter
            </Link>
          </div>
        </div>

        {translateError && (
          <p className="mt-3 text-xs text-rose-600 font-medium">{translateError}</p>
        )}
      </div>

      {/* Row 1: Extracted Product Info + Recommended Resolution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-surface p-6 lg:col-span-2">
          <h2 className="text-base font-bold text-navy-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Extracted Product & Purchase Details
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Product / Service</dt>
              <dd className="font-medium text-navy-900">{extracted_info.product_name}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Brand / Company</dt>
              <dd className="font-medium text-navy-900">{extracted_info.brand_or_company}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Seller / Platform</dt>
              <dd className="font-medium text-navy-900">
                {extracted_info.seller_or_platform} ({extracted_info.purchase_channel})
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Invoice / Order ID</dt>
              <dd className="font-medium text-navy-900">{extracted_info.order_or_invoice_id}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Purchase Date</dt>
              <dd className="font-medium text-navy-900">{extracted_info.purchase_date}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Amount Paid</dt>
              <dd className="font-medium text-navy-900">{extracted_info.amount_paid}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Warranty Period</dt>
              <dd className="font-medium text-navy-900">{extracted_info.warranty_period}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 uppercase">Warranty Expiry</dt>
              <dd className="font-medium text-navy-900">{extracted_info.warranty_expiry_date}</dd>
            </div>
          </dl>

          {extracted_info.extracted_conditions?.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">
                Extracted Terms & Conditions
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                {extracted_info.extracted_conditions.map((cond, i) => (
                  <li key={i}>{cond}</li>
                ))}
              </ul>
            </div>
          )}

          {extracted_info.missing_fields?.length > 0 && (
            <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
              <strong>Missing / Unconfirmed Fields:</strong>{" "}
              {extracted_info.missing_fields.join(", ")}
            </div>
          )}
        </div>

        {/* Recommended Resolution */}
        <div className="card-surface p-6 bg-navy-900 text-white border-navy-800 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-emerald-400 mb-3">
              Recommended Resolution Strategy
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">{recommended_resolution}</p>

            {warranty_assessment.remedy_options?.length > 0 && (
              <div className="mt-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Viable Remedy Options
                </p>
                {warranty_assessment.remedy_options.map((opt, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-navy-800/80 border border-navy-700 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white">{opt.option_type}</span>
                      <span className="text-emerald-400 font-semibold">
                        {opt.feasibility} Feasibility
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{opt.rationale}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/letter"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
          >
            Customize & Download Letter
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Row 2: Warranty Assessment (Confirmed vs Assumptions) */}
      <div className="card-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-base font-bold text-navy-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            Warranty & Refund Assessment
          </h2>
          <StatusBadge
            label={warranty_assessment.coverage_status}
            variant={getCoverageVariant(warranty_assessment.coverage_status)}
          />
        </div>
        <p className="text-sm text-slate-700 mb-5">{warranty_assessment.summary}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <h3 className="text-sm font-bold text-emerald-900 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Confirmed Facts (From Evidence)
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {warranty_assessment.confirmed_facts?.map((fact, i) => (
                <li key={i}>{fact}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
            <h3 className="text-sm font-bold text-amber-900 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              AI Assumptions & Unverified Points
            </h3>
            {warranty_assessment.ai_assumptions?.length > 0 ? (
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                {warranty_assessment.ai_assumptions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-600">No major assumptions flagged.</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
          <div className="rounded-xl border border-slate-200 p-4">
            <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Potential Coverage</h4>
            <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
              {warranty_assessment.potential_coverage?.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">
              Potential Exclusions
            </h4>
            <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
              {warranty_assessment.potential_exclusions?.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">
              Possible Claim Rejection Reasons
            </h4>
            <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
              {warranty_assessment.possible_rejection_reasons?.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Row 3: Missing Evidence Checklist & Automatic Dispute Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Missing Evidence */}
        <div className="card-surface p-6">
          <h2 className="text-base font-bold text-navy-900 mb-4 flex items-center gap-2">
            <ListChecks className="w-5 h-5 text-emerald-600" />
            Missing Evidence Checklist
          </h2>
          {missing_evidence?.length > 0 ? (
            <div className="space-y-3">
              {missing_evidence.map((item, idx) => {
                const checked = !!checkedEvidence[idx];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleEvidenceItem(idx)}
                    className={`cursor-pointer rounded-xl border p-4 transition-all ${
                      checked
                        ? "bg-emerald-50/60 border-emerald-200"
                        : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              checked ? "line-through text-slate-500" : "text-navy-900"
                            }`}
                          >
                            {item.item}
                          </p>
                          <StatusBadge
                            label={`${item.priority} Priority`}
                            variant={getPriorityVariant(item.priority)}
                          />
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{item.why_it_matters}</p>
                        <p className="text-xs text-emerald-800 mt-1.5 font-medium">
                          How to obtain: {item.how_to_obtain}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-600">No missing evidence items detected.</p>
          )}
        </div>

        {/* Dispute Timeline */}
        <div className="card-surface p-6">
          <h2 className="text-base font-bold text-navy-900 mb-4 flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-emerald-600" />
            Automatic Dispute Timeline
          </h2>
          <div className="relative pl-6 border-l-2 border-slate-200 space-y-5">
            {timeline?.map((ev, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-emerald-600 ring-4 ring-white" />
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-navy-900 bg-navy-50 px-2 py-0.5 rounded">
                    {ev.date}
                  </span>
                  <StatusBadge
                    label={ev.source}
                    variant={ev.source === "Confirmed from Document" ? "emerald" : "slate"}
                  />
                </div>
                <h3 className="text-sm font-bold text-navy-900">{ev.event_title}</h3>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{ev.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Step-by-Step Action Plan & Indian Consumer Rights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-surface p-6">
          <h2 className="text-base font-bold text-navy-900 mb-4">Step-by-Step Action Plan</h2>
          <div className="space-y-3">
            {action_plan?.map((step) => (
              <div
                key={step.step_number}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-emerald-700 uppercase">
                    Step {step.step_number} • {step.timeframe}
                  </span>
                  <span className="text-xs font-medium text-slate-600">{step.channel}</span>
                </div>
                <h3 className="text-sm font-bold text-navy-900">{step.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-navy-900 mb-3 flex items-center gap-2">
              <Scale className="w-5 h-5 text-emerald-600" />
              Relevant Consumer Rights (India)
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {applicable_rights_summary?.map((right, i) => (
                <li key={i}>{right}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">
              Official Escalation Channels
            </h3>
            <div className="space-y-2.5">
              {escalation_channels?.map((ch, i) => (
                <div key={i} className="rounded-lg border border-slate-200 p-3 text-xs">
                  <p className="font-bold text-navy-900">
                    {ch.name} <span className="text-emerald-700">({ch.channel_type})</span>
                  </p>
                  <p className="text-slate-600 mt-0.5">{ch.details}</p>
                  <p className="text-slate-500 mt-0.5">When: {ch.when_to_escalate}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Uncertainty & Disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-slate-100 p-4 text-xs text-slate-700 space-y-1.5">
        <p className="font-semibold text-navy-900 flex items-center gap-1.5">
          <Info className="w-4 h-4 text-navy-700" />
          Transparency & Legal Disclaimer
        </p>
        <p>{disclaimer}</p>
        {uncertainty_and_disclaimers?.length > 0 && (
          <ul className="list-disc pl-5 space-y-0.5 text-slate-600">
            {uncertainty_and_disclaimers.map((u, i) => (
              <li key={i}>{u}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
