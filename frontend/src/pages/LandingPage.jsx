import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileSearch,
  CheckSquare,
  CalendarClock,
  FileText,
  Scale,
  Languages,
  ArrowRight,
  Lock,
} from "lucide-react";

const FEATURES = [
  {
    icon: FileSearch,
    title: "Multimodal Document Analysis",
    desc: "Upload invoices, warranty cards, PDFs, damaged product photos, and support chat screenshots for instant structured extraction.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty & Refund Assessment",
    desc: "Evaluates coverage clauses, exclusions, and potential rejection reasons while clearly separating confirmed facts from AI assumptions.",
  },
  {
    icon: CheckSquare,
    title: "Missing Evidence Detection",
    desc: "Identifies gaps in your documentation and generates a prioritized checklist to strengthen your grievance before escalation.",
  },
  {
    icon: CalendarClock,
    title: "Automatic Dispute Timeline",
    desc: "Reconstructs purchase dates, warranty deadlines, complaint tickets, and company responses into a clear chronological timeline.",
  },
  {
    icon: FileText,
    title: "Complaint Letter & Email Studio",
    desc: "Drafts personalized formal letters and ready-to-send emails in polite, professional, or firm tones with one-click PDF export.",
  },
  {
    icon: Languages,
    title: "6-Language Consumer Guidance",
    desc: "Provides resolution guidance and complaint letters in English, Hindi, Kannada, Tamil, Telugu, and Malayalam.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Describe Your Issue",
    desc: "Share what went wrong with your online or offline purchase and your desired outcome.",
  },
  {
    step: "02",
    title: "Upload Evidence",
    desc: "Attach invoices, warranty terms, defect photos, or chat screenshots securely in memory.",
  },
  {
    step: "03",
    title: "Review AI Dashboard",
    desc: "Inspect extracted dates, warranty eligibility, missing proof, and a step-by-step action plan.",
  },
  {
    step: "04",
    title: "Send & Escalate",
    desc: "Download your tailored PDF complaint letter or escalate via NCH (1915) & e-Daakhil.",
  },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy-900 text-white border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-800 border border-navy-600 text-emerald-400 text-xs font-semibold mb-6">
              <Scale className="w-3.5 h-3.5" />
              Powered by Google Gemini Multimodal AI • India Consumer Guidance
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Resolve Consumer Disputes with{" "}
              <span className="text-emerald-400">Evidence, Clarity & Confidence.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              ConsumerGuard AI analyzes your invoices, warranty documents, defect photos, and
              support chats to uncover missing evidence, build your dispute timeline, explain your
              rights, and draft escalation-ready complaint letters.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-sm transition-colors"
              >
                Start Dispute Analysis
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/rights"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-800 hover:bg-navy-700 text-white border border-navy-600 font-semibold text-sm transition-colors"
              >
                Explore Consumer Rights
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                No permanent document storage
              </span>
              <span>• Online & Offline Purchases</span>
              <span>• 6 Indian Languages Supported</span>
              <span>• Informational guidance only</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900">
            More Than a Chatbot — An End-to-End Resolution Workspace
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Designed for ordinary consumers dealing with defective goods, rejected warranties,
            delayed deliveries, misleading claims, and stalled refunds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="card-surface-hover p-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-navy-900 mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-900 mb-8">How ConsumerGuard AI Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <span className="inline-block text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md mb-3">
                  STEP {item.step}
                </span>
                <h3 className="font-bold text-navy-900 text-base mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
