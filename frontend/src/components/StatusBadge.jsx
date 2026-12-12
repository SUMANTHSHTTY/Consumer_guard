import React from "react";

const TONE_CLASSES = {
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-200",
  navy: "bg-navy-50 text-navy-900 border-navy-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  red: "bg-rose-50 text-rose-800 border-rose-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function StatusBadge({ label, variant = "slate" }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        TONE_CLASSES[variant] || TONE_CLASSES.slate
      }`}
    >
      {label}
    </span>
  );
}
