"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { 
  Plus, 
  Trash2, 
  RotateCcw, 
  Sparkles, 
  Calculator, 
  Award, 
  Copy, 
  Check, 
  Layers, 
  BookOpen,
  ArrowRight
} from "lucide-react";
import { SubjectRow, UniversityScale } from "@/types";
import { calculateSGPA } from "@/lib/calculatorUtils";
import { UNIVERSITY_PRESETS } from "@/lib/constants";
import Link from "next/link";

export default function SgpaCalculator() {
  const [selectedUniv, setSelectedUniv] = useState<UniversityScale>("10-point-ugc");
  const [copied, setCopied] = useState(false);

  const activeScale = UNIVERSITY_PRESETS[selectedUniv] || UNIVERSITY_PRESETS["10-point-ugc"];

  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { id: "1", name: "Engineering Mathematics", credits: 4, grade: "A+", gradePoint: 9 },
    { id: "2", name: "Data Structures & Algorithms", credits: 4, grade: "O", gradePoint: 10 },
    { id: "3", name: "Computer Organization", credits: 3, grade: "A", gradePoint: 8 },
    { id: "4", name: "Digital Logic Design", credits: 3, grade: "B+", gradePoint: 7 },
    { id: "5", name: "DSA Programming Lab", credits: 2, grade: "O", gradePoint: 10 },
    { id: "6", name: "Professional Ethics", credits: 1, grade: "A", gradePoint: 8 },
  ]);

  const { sgpa, totalCredits, earnedPoints } = calculateSGPA(subjects);

  // Trigger celebration on outstanding SGPA
  useEffect(() => {
    if (sgpa >= 9.0 && subjects.length >= 3) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // graceful fallback
      }
    }
  }, [sgpa, subjects.length]);

  const handleGradeChange = (id: string, letter: string) => {
    const matchedGrade = activeScale.grades.find(g => g.letter === letter);
    const gradePoint = matchedGrade ? matchedGrade.points : 0;

    setSubjects(subjects.map(s => {
      if (s.id === id) {
        return { ...s, grade: letter, gradePoint };
      }
      return s;
    }));
  };

  const handleCreditChange = (id: string, credits: number) => {
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        return { ...s, credits: Math.max(0, credits) };
      }
      return s;
    }));
  };

  const handleNameChange = (id: string, name: string) => {
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        return { ...s, name };
      }
      return s;
    }));
  };

  const addSubject = () => {
    const defaultGrade = activeScale.grades[1] || activeScale.grades[0];
    setSubjects([
      ...subjects,
      {
        id: Date.now().toString(),
        name: `Course ${subjects.length + 1}`,
        credits: 3,
        grade: defaultGrade.letter,
        gradePoint: defaultGrade.points,
      },
    ]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length <= 1) return;
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const loadSampleTemplate = (type: "engineering-1" | "cs-core" | "school") => {
    if (type === "engineering-1") {
      setSubjects([
        { id: "1", name: "Engineering Physics / Chemistry", credits: 4, grade: "A", gradePoint: 8 },
        { id: "2", name: "Basic Electrical Engineering", credits: 3, grade: "A+", gradePoint: 9 },
        { id: "3", name: "Engineering Mechanics", credits: 3, grade: "B+", gradePoint: 7 },
        { id: "4", name: "Calculus & Linear Algebra", credits: 4, grade: "O", gradePoint: 10 },
        { id: "5", name: "Workshop Practice Lab", credits: 2, grade: "O", gradePoint: 10 },
        { id: "6", name: "Communicative English", credits: 2, grade: "A", gradePoint: 8 },
      ]);
    } else if (type === "cs-core") {
      setSubjects([
        { id: "1", name: "Operating Systems", credits: 4, grade: "A+", gradePoint: 9 },
        { id: "2", name: "Database Management Systems", credits: 4, grade: "O", gradePoint: 10 },
        { id: "3", name: "Theory of Computation", credits: 3, grade: "B+", gradePoint: 7 },
        { id: "4", name: "Software Engineering", credits: 3, grade: "A", gradePoint: 8 },
        { id: "5", name: "DBMS Laboratory", credits: 2, grade: "O", gradePoint: 10 },
      ]);
    } else {
      setSubjects([
        { id: "1", name: "Mathematics", credits: 4, grade: "A1", gradePoint: 10 },
        { id: "2", name: "Science", credits: 4, grade: "A2", gradePoint: 9 },
        { id: "3", name: "English Language & Lit", credits: 4, grade: "A1", gradePoint: 10 },
        { id: "4", name: "Social Science", credits: 4, grade: "B1", gradePoint: 8 },
        { id: "5", name: "Second Language", credits: 4, grade: "A2", gradePoint: 9 },
      ]);
    }
  };

  const resetAll = () => {
    setSubjects([
      { id: "1", name: "Subject 1", credits: 4, grade: "A+", gradePoint: 9 },
      { id: "2", name: "Subject 2", credits: 3, grade: "A", gradePoint: 8 },
    ]);
  };

  const copyReport = () => {
    let text = `🎓 StudentTools.in - SGPA Calculation Report\n`;
    text += `University Standard: ${activeScale.name}\n`;
    text += `Total Credits: ${totalCredits}\n`;
    text += `Total Grade Points: ${earnedPoints}\n`;
    text += `Semester SGPA: ${sgpa.toFixed(2)} / 10.0\n\n`;
    text += `Course Breakdown:\n`;
    subjects.forEach((s) => {
      text += `- ${s.name}: ${s.credits} Credits, Grade ${s.grade} (GP: ${s.gradePoint})\n`;
    });
    text += `\nCalculate yours free at: https://studenttools.in/sgpa-calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Semester Grade Point Average
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              SGPA Calculator
            </h1>
            <p className="text-indigo-100 text-sm max-w-xl">
              Calculate course-weighted SGPA with UGC, AICTE, VTU, Mumbai University, and CBSE grading scales with instant grade point conversion.
            </p>
          </div>

          {/* Quick Result Pill */}
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center min-w-[200px]">
            <div className="text-xs uppercase tracking-wider text-indigo-200 font-semibold mb-1">
              Your Semester SGPA
            </div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white flex items-baseline justify-center gap-1">
              {sgpa.toFixed(2)}
              <span className="text-sm font-semibold text-indigo-200">/ 10</span>
            </div>
            <div className="mt-2 text-xs font-medium text-emerald-300 flex items-center justify-center gap-2">
              <span>{totalCredits} Credits</span>
              <span>•</span>
              <span>{earnedPoints} Total Points</span>
            </div>
          </div>
        </div>
      </div>

      {/* Preset Toolbar & Quick Templates */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* University Selector */}
        <div className="flex-1 max-w-md">
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
            Grading Scale Preset
          </label>
          <select
            value={selectedUniv}
            onChange={(e) => {
              const newScale = e.target.value as UniversityScale;
              setSelectedUniv(newScale);
              const scaleInfo = UNIVERSITY_PRESETS[newScale];
              if (scaleInfo) {
                // update grade points of current rows
                setSubjects(subjects.map(s => {
                  const match = scaleInfo.grades.find(g => g.letter === s.grade) || scaleInfo.grades[1] || scaleInfo.grades[0];
                  return { ...s, grade: match.letter, gradePoint: match.points };
                }));
              }
            }}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {Object.entries(UNIVERSITY_PRESETS).map(([key, val]) => (
              <option key={key} value={key}>
                {val.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Sample Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            Quick Presets:
          </span>
          <button
            type="button"
            onClick={() => loadSampleTemplate("engineering-1")}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 transition-colors"
          >
            Engg 1st Sem
          </button>
          <button
            type="button"
            onClick={() => loadSampleTemplate("cs-core")}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 transition-colors"
          >
            CS Core Sem
          </button>
          <button
            type="button"
            onClick={() => loadSampleTemplate("school")}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 transition-colors"
          >
            School (CBSE)
          </button>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold"
            title="Reset to default"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={copyReport}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 text-xs font-semibold transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? "Copied" : "Copy Report"}</span>
          </button>
        </div>
      </div>

      {/* Main Subjects Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Course & Subject Details
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter subject name, credits, and select the grade obtained.
            </p>
          </div>
          <button
            type="button"
            onClick={addSubject}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            Add Subject
          </button>
        </div>

        {/* Table Header */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4 min-w-[200px]">Subject / Course Name</th>
                <th className="py-3 px-4 text-center w-28">Credits</th>
                <th className="py-3 px-4 text-center w-36">Grade</th>
                <th className="py-3 px-4 text-center w-28">Grade Points</th>
                <th className="py-3 px-4 text-center w-28">Credit × GP</th>
                <th className="py-3 px-4 text-center w-16">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {subjects.map((sub, idx) => (
                <tr key={sub.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-slate-400 text-xs">
                    {idx + 1}
                  </td>
                  <td className="py-3.5 px-4">
                    <input
                      type="text"
                      value={sub.name}
                      onChange={(e) => handleNameChange(sub.id, e.target.value)}
                      placeholder="e.g. Operating Systems"
                      className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-indigo-500 font-semibold text-slate-800 dark:text-slate-100 text-sm focus:outline-none px-1 py-1"
                    />
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={sub.credits}
                      onChange={(e) => handleCreditChange(sub.id, Number(e.target.value))}
                      className="w-16 mx-auto px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <select
                      value={sub.grade}
                      onChange={(e) => handleGradeChange(sub.id, e.target.value)}
                      className="w-28 mx-auto px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-indigo-600 dark:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {activeScale.grades.map((g) => (
                        <option key={g.letter} value={g.letter}>
                          {g.letter} ({g.points} pts)
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-center font-semibold text-slate-700 dark:text-slate-300">
                    {sub.gradePoint}
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-indigo-600 dark:text-indigo-400">
                    {sub.credits * sub.gradePoint}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => removeSubject(sub.id)}
                      disabled={subjects.length <= 1}
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Summary Footer */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm">
            <div>
              <span className="text-slate-400 text-xs block">Total Credits:</span>
              <span className="font-extrabold text-base text-slate-800 dark:text-slate-100">{totalCredits}</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Total Earned Points:</span>
              <span className="font-extrabold text-base text-slate-800 dark:text-slate-100">{earnedPoints}</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Formula:</span>
              <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">Σ(Credits × GP) / Σ(Credits)</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/cgpa-calculator"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-colors"
            >
              <span>Add SGPA to CGPA Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
