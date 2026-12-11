"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  GraduationCap, 
  Calculator, 
  Percent, 
  CalendarCheck, 
  Target, 
  Clock, 
  Cpu, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  ShieldCheck, 
  BookOpen, 
  ChevronRight,
  TrendingUp,
  Award,
  Zap
} from "lucide-react";
import { TOOLS_LIST, UNIVERSITY_PRESETS } from "@/lib/constants";
import { calculateAttendanceStatus, convertCgpaToPercentage } from "@/lib/calculatorUtils";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Quick interactive widget states on homepage
  const [quickCgpa, setQuickCgpa] = useState<number>(8.5);
  const [quickUniv, setQuickUniv] = useState<"cbse" | "vtu" | "mumbai" | "standard">("cbse");
  const quickPercentageResult = convertCgpaToPercentage(quickCgpa, quickUniv);

  const [quickAttended, setQuickAttended] = useState<number>(32);
  const [quickTotal, setQuickTotal] = useState<number>(40);
  const quickAttendanceResult = calculateAttendanceStatus(quickAttended, quickTotal, 75);

  const categories = ["All", "Academic Grades", "Conversions", "Campus Life", "Productivity", "STEM Tools", "Career"];

  const filteredTools = TOOLS_LIST.filter((tool) => {
    const matchesCategory = selectedCategory === "All" || tool.category === selectedCategory;
    const matchesQuery = 
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const getToolIcon = (id: string) => {
    switch (id) {
      case "cgpa-calculator": return <GraduationCap className="w-6 h-6 text-blue-500" />;
      case "sgpa-calculator": return <Calculator className="w-6 h-6 text-indigo-500" />;
      case "percentage-calculator": return <Percent className="w-6 h-6 text-pink-500" />;
      case "attendance-calculator": return <CalendarCheck className="w-6 h-6 text-emerald-500" />;
      case "marks-calculator": return <Target className="w-6 h-6 text-amber-500" />;
      case "study-timetable": return <Clock className="w-6 h-6 text-sky-500" />;
      case "unit-converter": return <Cpu className="w-6 h-6 text-cyan-500" />;
      case "resume-builder": return <FileText className="w-6 h-6 text-rose-500" />;
      default: return <Sparkles className="w-6 h-6 text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-16 py-6 sm:py-10">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 rounded-3xl p-8 sm:p-14 text-white shadow-2xl relative overflow-hidden border border-indigo-800/40">
          <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 bottom-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              India&apos;s #1 All-in-One Academic Toolkit for Students
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Smarter Academic Tools for <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-pink-400 bg-clip-text text-transparent">College & School</span> Success.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Calculate your CGPA & SGPA with official Indian university formulas, conquer the 75% attendance rule, generate custom study timetables, convert engineering units, and build ATS resumes. 100% free with zero ads or tracking.
            </p>

            {/* Hero Quick Search */}
            <div className="pt-2 max-w-xl">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search any tool (e.g. CGPA, Bunk Calculator, Resume, VTU, Units)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 backdrop-blur-md"
                />
              </div>
            </div>

            {/* Quick stats pills */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>UGC, VTU, Mumbai Univ, AKTU & CBSE</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Works 100% Client-Side & Offline</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>PDF & Calendar Exports</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Calculator Widgets (Instant value for landing visitors) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Quick CGPA to Percentage Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600">
                  <Percent className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    Instant CGPA to % Converter
                  </h3>
                  <p className="text-xs text-slate-500">Official university conversion</p>
                </div>
              </div>

              <Link
                href="/percentage-calculator"
                className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
              >
                <span>Full Tool</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Enter CGPA (0 - 10)
                </label>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="10"
                  value={quickCgpa}
                  onChange={(e) => setQuickCgpa(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Select Board
                </label>
                <select
                  value={quickUniv}
                  onChange={(e) => setQuickUniv(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100"
                >
                  <option value="cbse">CBSE (× 9.5)</option>
                  <option value="vtu">VTU ((CGPA-0.75)×10)</option>
                  <option value="mumbai">Mumbai Univ</option>
                  <option value="standard">Standard (× 10)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-purple-900 dark:text-purple-200">
                Calculated Percentage:
              </span>
              <span className="text-2xl font-black text-purple-700 dark:text-purple-300">
                {quickPercentageResult}%
              </span>
            </div>
          </div>

          {/* Quick Attendance Bunk Checker Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    Quick 75% Bunk Checker
                  </h3>
                  <p className="text-xs text-slate-500">Know your safe classes</p>
                </div>
              </div>

              <Link
                href="/attendance-calculator"
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <span>Full Planner</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Classes Attended
                </label>
                <input
                  type="number"
                  min="0"
                  value={quickAttended}
                  onChange={(e) => setQuickAttended(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Total Classes Held
                </label>
                <input
                  type="number"
                  min="1"
                  value={quickTotal}
                  onChange={(e) => setQuickTotal(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-emerald-900 dark:text-emerald-200 block">
                  Current: <strong>{quickAttendanceResult.currentPercentage}%</strong>
                </span>
                <span className="text-[11px] text-emerald-700 dark:text-emerald-400">
                  {quickAttendanceResult.status === "safe"
                    ? `Can bunk ${quickAttendanceResult.safeBunksRemaining} more lectures`
                    : `Must attend ${quickAttendanceResult.classesNeededToTarget} lectures`}
                </span>
              </div>
              <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${
                quickAttendanceResult.status === "safe" ? "bg-emerald-200 dark:bg-emerald-800 text-emerald-900 dark:text-emerald-100" : "bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100"
              }`}>
                {quickAttendanceResult.status === "safe" ? "Safe" : "Shortage"}
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* All 8 Tools Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Complete Student Feature Suite
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Select a specialized tool to streamline your studies, attendance, exams, and career.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.path}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:border-indigo-400 dark:hover:border-indigo-500/50 transition-all group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 group-hover:scale-110 transition-transform">
                    {getToolIcon(tool.id)}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                    {tool.badge}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {tool.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                <span>Launch Tool</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Supported Universities & Boards Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 dark:bg-slate-900/60 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              National & Global Compatibility
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Tailored for Indian Boards & Technical Universities
            </h3>
            <p className="text-xs text-slate-500">
              Preset conversion formulas calibrated against official university regulations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: "CBSE Class 10/12", formula: "CGPA × 9.5" },
              { name: "VTU Belagavi", formula: "(CGPA - 0.75) × 10" },
              { name: "Mumbai University", formula: "7.25 × CGPA + 11" },
              { name: "AKTU / UPTU", formula: "(CGPA - 0.75) × 10" },
              { name: "Anna University", formula: "CGPA × 10" },
              { name: "US 4.0 Scale", formula: "(GPA / 4) × 100" },
            ].map((u) => (
              <div
                key={u.name}
                className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 text-center space-y-1 shadow-sm"
              >
                <div className="font-extrabold text-xs text-slate-800 dark:text-slate-100">{u.name}</div>
                <div className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-bold">{u.formula}</div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              href="/university-scales"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Explore complete university grading tables and mark brackets →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h3>
          <p className="text-xs text-slate-500">
            Answers to common questions about calculations, attendance, and resume building.
          </p>
        </div>

        <div className="space-y-3">
          {[
            {
              q: "How is CGPA converted to percentage in CBSE vs VTU?",
              a: "In CBSE, percentage is calculated as CGPA × 9.5. For VTU Belagavi engineering colleges, the official formula is (CGPA - 0.75) × 10. Mumbai University uses 7.25 × CGPA + 11 for CGPA ≥ 7.0. StudentTools.in handles all these calculations automatically.",
            },
            {
              q: "How does the 75% attendance rule and bunk calculator work?",
              a: "Universities require at least 75% attendance to write semester examinations. Our calculator takes your attended and total classes to compute either the exact safe bunks remaining (if you are above 75%) or the consecutive classes you must attend without missing (if you have an attendance shortage).",
            },
            {
              q: "Is StudentTools.in completely free and safe for student data?",
              a: "Yes! StudentTools.in is 100% free with no login required. Your grades, resume details, and attendance entries are processed directly in your browser and saved to your device's local storage for privacy.",
            },
            {
              q: "Can I download my study timetable and resume as PDF?",
              a: "Yes! The study timetable can be downloaded as an iCalendar (.ics) file to sync with Google Calendar or Apple Calendar, or printed to PDF. The student resume builder provides 1-click A4 PDF export.",
            },
          ].map((faq, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5 shadow-sm"
            >
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                {faq.q}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
