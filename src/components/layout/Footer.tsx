"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, Heart, MessageSquarePlus, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { TOOLS_LIST } from "@/lib/constants";

export default function Footer() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({ name: "", email: "", university: "", feedback: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackForm.feedback.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackForm),
      });
      if (res.ok) {
        setFeedbackSuccess(true);
        setTimeout(() => {
          setFeedbackOpen(false);
          setFeedbackSuccess(false);
          setFeedbackForm({ name: "", email: "", university: "", feedback: "" });
        }, 2000);
      }
    } catch {
      // error handled gracefully
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Brand column */}
            <div className="space-y-4 md:col-span-1">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-lg text-slate-900 dark:text-white">
                  StudentTools<span className="text-amber-500">.in</span>
                </span>
              </Link>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Empowering college and school students across India and globally with 100% free, fast, and privacy-first academic calculators and career utilities.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Zero tracking • Works offline • No login required</span>
              </div>
            </div>

            {/* Quick Links Column 1: Calculators */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                Academic Calculators
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/cgpa-calculator" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    CGPA Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/sgpa-calculator" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    SGPA Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/percentage-calculator" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Percentage Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/attendance-calculator" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Attendance & Bunk Planner
                  </Link>
                </li>
                <li>
                  <Link href="/marks-calculator" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Marks & Target Score
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links Column 2: Planners & STEM */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                Planners & Tools
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/study-timetable" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Study Timetable Generator
                  </Link>
                </li>
                <li>
                  <Link href="/unit-converter" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Engineering Unit Converter
                  </Link>
                </li>
                <li>
                  <Link href="/resume-builder" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    Student Resume Builder
                  </Link>
                </li>
                <li>
                  <Link href="/university-scales" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    CBSE / VTU / MU Formulas
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Feedback & Support */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Missing Your University Formula?
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Autonomous college or special grading scheme? Tell us and we will add your university preset instantly.
              </p>
              <button
                type="button"
                onClick={() => setFeedbackOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 text-sm font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Suggest Formula / Feature</span>
              </button>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
            <p>© 2026 StudentTools.in. Made with passion for students everywhere.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                Ultra-fast Next.js
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for India & World
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Feedback Modal */}
      {feedbackOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 relative">
            {feedbackSuccess ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Feedback Received!</h3>
                <p className="text-sm text-slate-500 mt-1">Thank you for helping us make StudentTools.in better.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Suggest University Formula / Feature
                  </h3>
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(false)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-semibold"
                  >
                    ✕
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Your College / University Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SRM, Manipal, Delhi University, Anna Univ"
                    value={feedbackForm.university}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, university: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Details / Formula / Suggestion
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="e.g. In our college, CGPA to percentage is (CGPA - 0.5) * 10 or please add..."
                    value={feedbackForm.feedback}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, feedback: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Your Email (Optional, if you want an update)
                  </label>
                  <input
                    type="email"
                    placeholder="student@example.com"
                    value={feedbackForm.email}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(false)}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-md shadow-indigo-500/20 disabled:opacity-50"
                  >
                    {submitting ? "Sending..." : "Submit Suggestion"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
