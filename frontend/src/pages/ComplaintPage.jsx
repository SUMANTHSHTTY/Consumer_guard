import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Store,
  ArrowRight,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { useDispute, SUPPORTED_LANGUAGES } from "../context/DisputeContext";
import PrivacyBanner from "../components/PrivacyBanner";

export default function ComplaintPage() {
  const navigate = useNavigate();
  const { complaintForm, updateFormField, loadSampleComplaint } = useDispute();
  const [error, setError] = React.useState("");

  const handleContinue = (e) => {
    e.preventDefault();
    if (complaintForm.complaintText.trim().length < 15) {
      setError("Please describe your consumer issue in at least 15 characters.");
      return;
    }
    setError("");
    navigate("/upload");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Step 1 of 2 • Complaint Details
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
            Describe Your Consumer Dispute
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tell us what happened with your product or service. You will upload supporting documents
            on the next screen.
          </p>
        </div>

        <button
          type="button"
          onClick={loadSampleComplaint}
          className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          Load Sample Case
        </button>
      </div>

      <PrivacyBanner compact />

      <form onSubmit={handleContinue} className="card-surface p-6 sm:p-8 mt-6 space-y-6">
        {/* Purchase Channel */}
        <div>
          <label className="block text-sm font-semibold text-navy-900 mb-2">
            Where was the purchase made?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => updateFormField("purchaseChannel", "online")}
              className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                complaintForm.purchaseChannel === "online"
                  ? "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-600/20"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <ShoppingBag
                className={`w-5 h-5 ${
                  complaintForm.purchaseChannel === "online"
                    ? "text-emerald-700"
                    : "text-slate-500"
                }`}
              />
              <div>
                <p className="font-semibold text-sm text-navy-900">Online Purchase</p>
                <p className="text-xs text-slate-500">E-commerce marketplace, brand site, or app</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => updateFormField("purchaseChannel", "offline")}
              className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                complaintForm.purchaseChannel === "offline"
                  ? "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-600/20"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <Store
                className={`w-5 h-5 ${
                  complaintForm.purchaseChannel === "offline"
                    ? "text-emerald-700"
                    : "text-slate-500"
                }`}
              />
              <div>
                <p className="font-semibold text-sm text-navy-900">Offline Store / Service</p>
                <p className="text-xs text-slate-500">Retail shop, showroom, dealer, or local vendor</p>
              </div>
            </button>
          </div>
        </div>

        {/* Complaint Description */}
        <div>
          <label
            htmlFor="complaintText"
            className="block text-sm font-semibold text-navy-900 mb-1.5"
          >
            Complaint Description <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="complaintText"
            rows={5}
            required
            value={complaintForm.complaintText}
            onChange={(e) => updateFormField("complaintText", e.target.value)}
            placeholder="Describe the defect, warranty denial, delayed delivery, misleading claim, or refund refusal. Include key dates and what customer support replied..."
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
          {error && (
            <p className="mt-2 text-xs text-rose-600 flex items-center gap-1.5 font-medium">
              <AlertCircle className="w-4 h-4" />
              {error}
            </p>
          )}
        </div>

        {/* Optional Product / Order Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Product / Service Name (Optional)
            </label>
            <input
              type="text"
              value={complaintForm.productHint}
              onChange={(e) => updateFormField("productHint", e.target.value)}
              placeholder="e.g., AeroBook Pro 14 Laptop"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Brand / Seller Name (Optional)
            </label>
            <input
              type="text"
              value={complaintForm.companyHint}
              onChange={(e) => updateFormField("companyHint", e.target.value)}
              placeholder="e.g., AeroTech India / ShopSphere"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Purchase Date (Optional)
            </label>
            <input
              type="date"
              value={complaintForm.purchaseDateHint}
              onChange={(e) => updateFormField("purchaseDateHint", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Order / Invoice ID (Optional)
            </label>
            <input
              type="text"
              value={complaintForm.orderIdHint}
              onChange={(e) => updateFormField("orderIdHint", e.target.value)}
              placeholder="e.g., INV-SS-2026-88412"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Desired Outcome, Language & Tone */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Preferred Output Language
            </label>
            <select
              value={complaintForm.language}
              onChange={(e) => updateFormField("language", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-emerald-600 focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Complaint Letter Tone
            </label>
            <select
              value={complaintForm.tone}
              onChange={(e) => updateFormField("tone", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-emerald-600 focus:outline-none"
            >
              <option value="professional">Professional (Balanced)</option>
              <option value="polite">Polite (Collaborative)</option>
              <option value="firm">Firm (Escalation-Ready)</option>
            </select>
          </div>

          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Desired Resolution
            </label>
            <input
              type="text"
              value={complaintForm.desiredOutcome}
              onChange={(e) => updateFormField("desiredOutcome", e.target.value)}
              placeholder="e.g., Free replacement or full refund"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Optional Sender Info for Letter */}
        <div className="pt-4 border-t border-slate-200">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Optional Sender Details (for Complaint Letter Only — Leave Blank to Use Placeholders)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              value={complaintForm.consumerName}
              onChange={(e) => updateFormField("consumerName", e.target.value)}
              placeholder="Your Name (optional)"
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
            <input
              type="text"
              value={complaintForm.consumerContact}
              onChange={(e) => updateFormField("consumerContact", e.target.value)}
              placeholder="Email or Phone (optional)"
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
            <input
              type="text"
              value={complaintForm.consumerAddress}
              onChange={(e) => updateFormField("consumerAddress", e.target.value)}
              placeholder="City / State (optional)"
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-colors"
          >
            Continue to Document Upload
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
