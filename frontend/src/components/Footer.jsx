import React from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, PhoneCall } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-navy-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-semibold text-base mb-2">ConsumerGuard AI</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              An AI-powered consumer dispute resolution assistant built to help ordinary consumers
              analyze invoices, warranty clauses, and complaints with clear evidence checklists.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-2">Quick Navigation</h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link to="/submit" className="hover:text-emerald-400 transition-colors">
                  Submit Complaint
                </Link>
              </li>
              <li>
                <Link to="/upload" className="hover:text-emerald-400 transition-colors">
                  Upload Evidence
                </Link>
              </li>
              <li>
                <Link to="/rights" className="hover:text-emerald-400 transition-colors">
                  Indian Consumer Rights & Portals
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">
                  About & Privacy Architecture
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              Official India Helpline
            </h4>
            <p className="text-sm text-slate-300">
              National Consumer Helpline (NCH): <strong className="text-white">1915</strong> /{" "}
              <strong className="text-white">1800-11-4000</strong>
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Portal: consumerhelpline.gov.in • e-Daakhil: edaakhil.nic.in
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            Informational guidance only — not professional legal advice. Outcomes, warranty claims,
            refunds, or compensation are never guaranteed.
          </p>
          <p>Powered by Google Gemini API</p>
        </div>
      </div>
    </footer>
  );
}
