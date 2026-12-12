import React from "react";
import { ShieldCheck, Cpu, Lock, Scale, Layers } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          About ConsumerGuard AI
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
          Evidence-Driven Consumer Dispute Resolution
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
          ConsumerGuard AI empowers ordinary consumers to resolve disputes involving defective
          products, warranty rejections, delayed deliveries, misleading advertisements, and stalled
          refunds without needing legal training.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-surface p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <Cpu className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-navy-900">
              Powered by Google Gemini Multimodal AI
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Built with the official Google Gen AI SDK and configurable Gemini Flash multimodal
            models, ConsumerGuard AI inspects invoices, PDFs, warranty cards, defect photos, and
            customer chat screenshots simultaneously to produce structured resolution guidance.
          </p>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <Layers className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-navy-900">Why Not Just a Chatbot?</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Instead of generic chat replies, ConsumerGuard AI delivers a unified workspace:
            extracted product records, confirmed facts vs. AI assumptions, a prioritized missing
            evidence checklist, an automatic timeline, and a multilingual PDF complaint studio.
          </p>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <Lock className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-navy-900">Privacy & Document Safety</h2>
          </div>
          <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-5">
            <li>Uploaded documents are processed in memory and not permanently stored.</li>
            <li>Interactions opt out of server storage (<code>store=False</code>) by default.</li>
            <li>Uploaded files are treated as untrusted data to defend against prompt injection.</li>
            <li>Users are reminded to redact sensitive financial/identity numbers before upload.</li>
          </ul>
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <Scale className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-navy-900">Important Disclaimer</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            ConsumerGuard AI provides informational consumer guidance grounded in Indian Consumer
            Protection Act, 2019 reference material. It does not provide professional legal advice
            and never guarantees warranty approval, refunds, or compensation.
          </p>
        </div>
      </div>

      <div className="card-surface p-6 bg-navy-900 text-white border-navy-800">
        <h2 className="text-base font-bold text-emerald-400 mb-2 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" />
          Technology Stack
        </h2>
        <p className="text-sm text-slate-300">
          Frontend: React, Vite, Tailwind CSS, Lucide Icons, jsPDF • Backend: Python, FastAPI,
          Pydantic • AI: Official Google Gen AI SDK (<code>google-genai</code>)
        </p>
      </div>
    </div>
  );
}
