import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Sparkles, ArrowRight, CheckCircle2, Calculator, Percent } from "lucide-react";
import { UNIVERSITY_PRESETS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "University Grading Scales & Conversion Formulas - StudentTools.in",
  description: "Official CGPA to percentage conversion formulas and 10-point grade scales for UGC, VTU Belagavi, Mumbai University, AKTU, Anna University, and CBSE.",
};

export default function UniversityScalesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Hero */}
      <div className="bg-gradient-to-r from-indigo-700 via-indigo-800 to-purple-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="space-y-3 max-w-3xl relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
            <BookOpen className="w-3.5 h-3.5 text-amber-300" />
            Official Academic Reference
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Indian & Global University Grading Standards
          </h1>
          <p className="text-indigo-200 text-sm sm:text-base leading-relaxed">
            Understanding how your CGPA translates to marks percentage is critical for campus placement eligibility, Higher Studies (GATE, CAT, GRE), and government exams. Here is the verified breakdown for top university systems.
          </p>
        </div>
      </div>

      {/* University Cards Grid */}
      <div className="space-y-8">
        {Object.entries(UNIVERSITY_PRESETS).map(([key, scale]) => (
          <div
            key={key}
            id={key}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 scroll-mt-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {key.toUpperCase()}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {scale.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {scale.description}
                </p>
              </div>

              {/* Conversion Formula Badge */}
              <div className="bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-4 py-2.5 rounded-2xl flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-wider text-indigo-500 font-bold">
                  Official Conversion Formula:
                </span>
                <span className="font-mono text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                  {scale.cgpaFormula}
                </span>
              </div>
            </div>

            {/* Grading Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 px-4">Letter Grade</th>
                    <th className="py-2.5 px-4">Grade Point</th>
                    <th className="py-2.5 px-4">Marks Range</th>
                    <th className="py-2.5 px-4">Performance Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {scale.grades.map((g) => (
                    <tr key={g.letter} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="py-2.5 px-4 font-black text-indigo-600 dark:text-indigo-400 text-sm">
                        {g.letter}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-slate-800 dark:text-slate-100">
                        {g.points}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                        {g.minMarks !== undefined ? `≥ ${g.minMarks}%` : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-slate-500">
                        {g.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Action link */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <Link
                href="/cgpa-calculator"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <span>Calculate your CGPA with {scale.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
