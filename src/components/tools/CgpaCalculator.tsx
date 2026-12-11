"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { 
  Plus, 
  Trash2, 
  RotateCcw, 
  Sparkles, 
  TrendingUp, 
  Award, 
  HelpCircle, 
  Share2, 
  Copy, 
  Check, 
  Info,
  BookOpen
} from "lucide-react";
import { SemesterRow } from "@/types";
import { calculateCGPA, convertCgpaToPercentage, predictTargetSgpa } from "@/lib/calculatorUtils";
import { UNIVERSITY_PRESETS } from "@/lib/constants";

export default function CgpaCalculator() {
  const [semesters, setSemesters] = useState<SemesterRow[]>([
    { id: "1", semNumber: 1, sgpa: 8.2, credits: 20 },
    { id: "2", semNumber: 2, sgpa: 8.6, credits: 22 },
    { id: "3", semNumber: 3, sgpa: 8.4, credits: 24 },
    { id: "4", semNumber: 4, sgpa: 8.8, credits: 22 },
  ]);

  const [useCredits, setUseCredits] = useState(true);
  const [selectedUniv, setSelectedUniv] = useState<"10-point-ugc" | "10-point-vtu" | "10-point-mumbai" | "10-point-aktu" | "4-point-us">("10-point-ugc");
  const [targetCgpa, setTargetCgpa] = useState<number>(9.0);
  const [totalDegreeSems, setTotalDegreeSems] = useState<number>(8);
  const [copied, setCopied] = useState(false);

  // Computed results
  const currentSemesters = useCredits 
    ? semesters 
    : semesters.map(s => ({ ...s, credits: 20 }));

  const { cgpa, totalCredits } = calculateCGPA(currentSemesters);
  
  // Predictor
  const prediction = predictTargetSgpa(
    cgpa,
    semesters.length,
    totalDegreeSems,
    targetCgpa
  );

  // Percentage equivalent
  const percentageEquiv = convertCgpaToPercentage(
    cgpa,
    selectedUniv === "10-point-vtu" ? "vtu" :
    selectedUniv === "10-point-mumbai" ? "mumbai" :
    selectedUniv === "10-point-aktu" ? "aktu" : "standard"
  );

  // Trigger confetti for high achievement
  useEffect(() => {
    if (cgpa >= 8.5 && semesters.length >= 2) {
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
  }, [cgpa, semesters.length]);

  const addSemester = () => {
    const nextSem = semesters.length + 1;
    setSemesters([
      ...semesters,
      { id: Date.now().toString(), semNumber: nextSem, sgpa: 8.0, credits: 20 }
    ]);
  };

  const removeSemester = (id: string) => {
    if (semesters.length <= 1) return;
    const filtered = semesters.filter(s => s.id !== id);
    // re-index semester numbers
    const reindexed = filtered.map((s, idx) => ({ ...s, semNumber: idx + 1 }));
    setSemesters(reindexed);
  };

  const updateSemester = (id: string, field: "sgpa" | "credits", value: number) => {
    setSemesters(semesters.map(s => {
      if (s.id === id) {
        return { ...s, [field]: value };
      }
      return s;
    }));
  };

  const resetAll = () => {
    setSemesters([
      { id: "1", semNumber: 1, sgpa: 8.0, credits: 20 },
      { id: "2", semNumber: 2, sgpa: 8.0, credits: 20 },
    ]);
  };

  const copyReport = () => {
    const text = `📊 StudentTools.in - CGPA Report\n` +
      `Semesters Tracked: ${semesters.length}\n` +
      `Overall CGPA: ${cgpa.toFixed(2)} / 10.0\n` +
      `Equivalent Percentage: ${percentageEquiv}%\n` +
      `Total Credits: ${totalCredits}\n` +
      `Calculated for: ${UNIVERSITY_PRESETS[selectedUniv]?.name}\n` +
      `Calculate yours free at: https://studenttools.in/cgpa-calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Cumulative Grade Point Average
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              CGPA Calculator & Target Predictor
            </h1>
            <p className="text-blue-100 text-sm max-w-xl">
              Compute weighted or unweighted CGPA across semesters with live Indian university formula conversions and predict required future grades.
            </p>
          </div>

          {/* Quick Result Pill */}
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center min-w-[200px]">
            <div className="text-xs uppercase tracking-wider text-blue-200 font-semibold mb-1">
              Your Current CGPA
            </div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white flex items-baseline justify-center gap-1">
              {cgpa.toFixed(2)}
              <span className="text-sm font-semibold text-blue-200">/ 10</span>
            </div>
            <div className="mt-2 text-xs font-medium text-emerald-300 flex items-center justify-center gap-1">
              <Award className="w-3.5 h-3.5" />
              ≈ {percentageEquiv}% Marks
            </div>
          </div>
        </div>
      </div>

      {/* Settings Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* University Preset Picker */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5">
            University / Board Formula
          </label>
          <select
            value={selectedUniv}
            onChange={(e) => setSelectedUniv(e.target.value as any)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option value="10-point-ugc">UGC / AICTE Standard (10-Pt)</option>
            <option value="10-point-vtu">VTU Belagavi ((CGPA - 0.75) × 10)</option>
            <option value="10-point-mumbai">Mumbai University (7.25 × CGPA + 11)</option>
            <option value="10-point-aktu">AKTU / UPTU Lucknow</option>
            <option value="4-point-us">US 4.0 Scale (Global)</option>
          </select>
        </div>

        {/* Weighting Mode */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-0.5">
              Semester Weighting
            </div>
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {useCredits ? "Weighted by Credits" : "Equal Weight per Semester"}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setUseCredits(!useCredits)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              useCredits 
                ? "bg-indigo-600 text-white shadow-sm" 
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            }`}
          >
            {useCredits ? "Credits ON" : "Credits OFF"}
          </button>
        </div>

        {/* Action Controls */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={copyReport}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 text-xs font-semibold transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied!" : "Copy Report"}
          </button>
        </div>
      </div>

      {/* Main Grid: Semester Rows on Left, Insights & Predictor on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Semesters Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Semester SGPA Entries
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Enter your SGPA and total credits for each completed semester.
                </p>
              </div>
              <button
                type="button"
                onClick={addSemester}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 transition-all hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                Add Semester
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-3">
              {semesters.map((sem) => (
                <div
                  key={sem.id}
                  className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 transition-all"
                >
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <span className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs flex items-center justify-center">
                      S{sem.semNumber}
                    </span>
                    <span className="font-semibold text-sm text-slate-800 dark:text-slate-100">
                      Semester {sem.semNumber}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    {useCredits && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-slate-400">Credits:</span>
                        <input
                          type="number"
                          min="1"
                          max="40"
                          value={sem.credits}
                          onChange={(e) => updateSemester(sem.id, "credits", Number(e.target.value))}
                          className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-center text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    )}

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium text-slate-400">SGPA:</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        value={sem.sgpa}
                        onChange={(e) => updateSemester(sem.id, "sgpa", Math.min(10, Math.max(0, Number(e.target.value))))}
                        className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-bold text-center text-indigo-600 dark:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeSemester(sem.id)}
                      disabled={semesters.length <= 1}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
                      title="Remove semester"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual Trajectory Graph */}
            <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-indigo-500" />
                  Semester Trajectory
                </span>
                <span className="text-xs font-medium text-slate-400">Scale 0 - 10</span>
              </div>

              <div className="h-28 flex items-end gap-2 pt-4 px-2">
                {semesters.map((s) => {
                  const heightPercent = Math.min(100, (s.sgpa / 10) * 100);
                  return (
                    <div key={s.id} className="flex-1 flex flex-col items-center gap-1 group">
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        {s.sgpa.toFixed(1)}
                      </span>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-t-lg h-20 flex items-end overflow-hidden">
                        <div 
                          className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg transition-all duration-500 group-hover:brightness-110"
                          style={{ height: `${heightPercent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500">
                        S{s.semNumber}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Target CGPA Predictor & University Formula Card */}
        <div className="space-y-6">
          
          {/* Target CGPA Predictor */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Target CGPA Predictor
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Plan remaining semesters
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  <span>Target Graduation CGPA</span>
                  <span className="text-indigo-600 font-bold">{targetCgpa.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="6.0"
                  max="10.0"
                  step="0.05"
                  value={targetCgpa}
                  onChange={(e) => setTargetCgpa(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Total Semesters in Degree
                </label>
                <select
                  value={totalDegreeSems}
                  onChange={(e) => setTotalDegreeSems(Number(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 dark:text-slate-100"
                >
                  <option value={8}>8 Semesters (B.Tech / B.E. Engineering)</option>
                  <option value={6}>6 Semesters (B.Sc / BCA / BBA / B.Com)</option>
                  <option value={10}>10 Semesters (Integrated M.Tech / Dual Degree)</option>
                  <option value={4}>4 Semesters (M.Tech / MCA / M.Sc)</option>
                </select>
              </div>

              {/* Prediction Result Pill */}
              <div className={`p-4 rounded-2xl border text-sm ${
                prediction.possible 
                  ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-200"
                  : "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50 text-amber-900 dark:text-amber-200"
              }`}>
                {prediction.possible ? (
                  <div className="space-y-1">
                    <div className="font-bold text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Goal is Achievable!
                    </div>
                    <div className="text-sm">
                      You need an average SGPA of <span className="font-extrabold text-base underline">{prediction.requiredSgpa}</span> in the remaining {totalDegreeSems - semesters.length} semester(s) to reach your target of {targetCgpa}.
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      Target Exceeds Limit
                    </div>
                    <div className="text-xs">
                      Even with a perfect 10.0 in all remaining semesters, the maximum achievable CGPA is <span className="font-bold">{prediction.maxPossible}</span>. Try aiming for {prediction.maxPossible - 0.2}.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Grading Formula Guide Card */}
          <div className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
              <Info className="w-4 h-4 text-indigo-500" />
              <span>Conversion Formula Reference</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong>{UNIVERSITY_PRESETS[selectedUniv]?.name}</strong>:
              <br />
              {UNIVERSITY_PRESETS[selectedUniv]?.cgpaFormula}
            </p>
            <div className="pt-2">
              <a
                href="/university-scales"
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                View all university grading standards →
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
