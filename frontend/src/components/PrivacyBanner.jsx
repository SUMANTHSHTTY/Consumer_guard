import React from "react";
import { Lock, AlertTriangle } from "lucide-react";

export default function PrivacyBanner({ compact = false }) {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-slate-800">
      <div className="flex items-start gap-3">
        <Lock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
        <div className="text-sm space-y-1">
          <p className="font-semibold text-navy-900">
            Privacy-First Document Processing
          </p>
          <p className="text-slate-700 leading-relaxed">
            Uploaded files are processed in memory through the Google Gemini API and are{" "}
            <strong>not permanently stored</strong> on our server. Please{" "}
            <strong>redact sensitive financial or personal details</strong> (full card numbers,
            bank account numbers, Aadhaar/PAN, or passwords) before uploading.
          </p>
          {!compact && (
            <p className="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              AI analysis provides informational guidance only and is not a substitute for formal
              legal advice.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
