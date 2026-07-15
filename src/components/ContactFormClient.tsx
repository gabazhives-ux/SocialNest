"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactFormClient() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="text-center space-y-4 py-8">
        <div className="h-12 w-12 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 text-brand-emerald flex items-center justify-center mx-auto">
          <CheckCircle2 size={24} />
        </div>
        <h3 className="text-xl font-bold text-white">Enquiry Submitted!</h3>
        <p className="text-sm text-slate-400 max-w-sm mx-auto">
          Thank you for reaching out. We have logged your request and a support agent will contact you via email shortly.
        </p>
        <div className="pt-2">
          <button
            onClick={() => setSubmitted(false)}
            className="rounded-lg border border-white/10 px-5 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-xl font-bold text-white">Send Us a Message</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Full Name <span className="text-brand-emerald">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Email Address <span className="text-brand-emerald">*</span>
          </label>
          <input
            type="email"
            required
            placeholder="johndoe@mail.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Subject</label>
        <input
          type="text"
          placeholder="API Integration, Bulk accounts inquiry, etc."
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Message <span className="text-brand-emerald">*</span>
        </label>
        <textarea
          required
          rows={5}
          placeholder="Type your message here..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3.5 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors disabled:opacity-50"
      >
        {loading ? (
          <span>Submitting...</span>
        ) : (
          <>
            <Send size={15} />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
