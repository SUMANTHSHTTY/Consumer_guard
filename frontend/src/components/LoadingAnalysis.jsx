import React, { useEffect, useState } from "react";
import { Loader2, FileSearch, ShieldCheck, CalendarClock, FileText } from "lucide-react";

const STEPS = [
  { icon: FileSearch, text: "Reading complaint context and validating uploaded evidence..." },
  { icon: ShieldCheck, text: "Inspecting warranty conditions, exclusions & confirmed facts..." },
  { icon: CalendarClock, text: "Reconstructing dispute timeline & detecting missing evidence..." },
  { icon: FileText, text: "Drafting personalized complaint letter and resolution plan..." },
];

export default function LoadingAnalysis() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card-surface p-8 text-center max-w-xl mx-auto my-8 border-emerald-200">
      <div className="w-14 h-14 rounded-2xl bg-navy-900 text-emerald-400 flex items-center justify-center mx-auto mb-5 shadow-sm">
        <Loader2 className="w-7 h-7 animate-spin" />
      </div>
      <h3 className="text-xl font-bold text-navy-900 mb-2">
        Analyzing Your Dispute with Gemini AI
      </h3>
      <p className="text-sm text-slate-600 mb-6">
        Extracting dates, warranty terms, evidence gaps, and consumer remedies. This usually takes
        10–25 seconds depending on document size.
      </p>

      <div className="space-y-2.5 text-left">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={step.text}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg border text-sm transition-all ${
                isCurrent
                  ? "bg-emerald-50 border-emerald-300 text-navy-900 font-medium"
                  : "bg-slate-50 border-slate-200 text-slate-500"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isCurrent ? "text-emerald-600" : "text-slate-400"
                }`}
              />
              <span>{step.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
