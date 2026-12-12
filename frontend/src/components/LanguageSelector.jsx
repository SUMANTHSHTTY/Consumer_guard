import React from "react";
import { Languages } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "../context/DisputeContext";

export default function LanguageSelector({
  value,
  onChange,
  disabled = false,
  label = "Output Language",
}) {
  return (
    <div className="inline-flex items-center gap-2">
      <Languages className="w-4 h-4 text-emerald-600 shrink-0" />
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide sr-only">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        aria-label={label}
        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-navy-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 disabled:opacity-60"
      >
        {SUPPORTED_LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
    </div>
  );
}
