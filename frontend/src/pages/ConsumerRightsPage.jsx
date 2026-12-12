import React, { useEffect, useState } from "react";
import {
  Scale,
  ExternalLink,
  PhoneCall,
  Send,
  Loader2,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import { askRightsAssistant, fetchOfficialResources } from "../api/client";
import LanguageSelector from "../components/LanguageSelector";

const SIX_RIGHTS = [
  {
    title: "Right to Safety",
    desc: "Protection against goods and services that are hazardous to life and property.",
  },
  {
    title: "Right to be Informed",
    desc: "Right to accurate details on quality, quantity, price, warranty, and ingredients to prevent unfair trade practices.",
  },
  {
    title: "Right to Choose",
    desc: "Freedom to select from competing products and services without forced bundling or coercion.",
  },
  {
    title: "Right to be Heard",
    desc: "Assurance that consumer complaints will receive fair attention in grievance forums.",
  },
  {
    title: "Right to Seek Redressal",
    desc: "Right to request repair, replacement, refund, or fair settlement against defective goods or deficient services.",
  },
  {
    title: "Right to Consumer Education",
    desc: "Right to know your consumer protections and official escalation portals.",
  },
];

const QUICK_QUESTIONS = [
  "Can a service center reject warranty verbally without a written job sheet?",
  "What are e-commerce platforms required to do if a seller refuses a valid refund?",
  "How do I escalate if a company ignores my complaint for more than 15 days?",
];

export default function ConsumerRightsPage() {
  const [resources, setResources] = useState(null);
  const [question, setQuestion] = useState("");
  const [language, setLanguage] = useState("English");
  const [purchaseChannel, setPurchaseChannel] = useState("general");
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOfficialResources()
      .then(setResources)
      .catch(() => {});
  }, []);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (question.trim().length < 3) return;
    setError("");
    setLoading(true);
    try {
      const res = await askRightsAssistant({
        question: question.trim(),
        language,
        purchase_channel: purchaseChannel,
      });
      setAnswer(res);
    } catch (err) {
      setError(err.message || "Unable to fetch consumer rights guidance.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Verified Consumer Protection Act, 2019 Guide
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
          Consumer Rights & Official Escalation Portals (India)
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Understand your core rights in plain language and access verified government grievance
          channels without needing legal jargon.
        </p>
      </div>

      {/* 6 Core Consumer Rights */}
      <section>
        <h2 className="text-lg font-bold text-navy-900 mb-4 flex items-center gap-2">
          <Scale className="w-5 h-5 text-emerald-600" />
          Six Core Consumer Rights (Consumer Protection Act, 2019)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SIX_RIGHTS.map((r) => (
            <div key={r.title} className="card-surface p-5">
              <h3 className="font-bold text-navy-900 text-sm mb-1.5">{r.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Portals */}
      <section>
        <h2 className="text-lg font-bold text-navy-900 mb-4 flex items-center gap-2">
          <PhoneCall className="w-5 h-5 text-emerald-600" />
          Verified Official Grievance & Filing Portals
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {(resources?.portals || []).map((portal) => (
            <div key={portal.name} className="card-surface-hover p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-navy-900 text-base">{portal.name}</h3>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline shrink-0"
                  >
                    Visit
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 inline-block px-2.5 py-0.5 rounded mt-2">
                  {portal.contact}
                </p>
                <p className="text-sm text-slate-700 mt-3">{portal.purpose}</p>
                <p className="text-xs text-slate-500 mt-2">
                  <strong>When to use:</strong> {portal.when_to_use}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Grounded Gemini Rights Assistant */}
      <section className="card-surface p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              Ask the Consumer Rights Assistant
            </h2>
            <p className="text-xs text-slate-600">
              Answers are strictly grounded in our verified Indian Consumer Protection Act 2019
              reference material.
            </p>
          </div>
          <LanguageSelector value={language} onChange={setLanguage} disabled={loading} />
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuestion(q)}
              className="text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-slate-700 transition-colors text-left"
            >
              {q}
            </button>
          ))}
        </div>

        <form onSubmit={handleAsk} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={purchaseChannel}
              onChange={(e) => setPurchaseChannel(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm bg-white sm:w-44"
            >
              <option value="general">General Purchase</option>
              <option value="online">Online / E-Commerce</option>
              <option value="offline">Offline Retail</option>
            </select>

            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a question about warranties, refunds, delayed deliveries, or NCH..."
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />

            <button
              type="submit"
              disabled={loading || question.trim().length < 3}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              Ask Gemini
            </button>
          </div>
        </form>

        {error && <p className="mt-3 text-xs text-rose-600 font-medium">{error}</p>}

        {answer && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 space-y-4">
            <p className="text-sm text-navy-900 leading-relaxed whitespace-pre-line">
              {answer.answer}
            </p>

            {answer.key_takeaways?.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase text-emerald-800 mb-2">
                  Key Takeaways
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {answer.key_takeaways.map((t, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {answer.recommended_portals?.length > 0 && (
              <div className="text-xs text-slate-700">
                <strong>Recommended Portals:</strong> {answer.recommended_portals.join(" • ")}
              </div>
            )}

            <p className="text-xs text-slate-500 flex items-center gap-1.5 pt-2 border-t border-emerald-200">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              {answer.disclaimer}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
