"use client";

import React, { useState } from "react";
import { 
  Target, 
  Sparkles, 
  Award, 
  AlertCircle, 
  CheckCircle2, 
  RotateCcw, 
  HelpCircle,
  Copy,
  Check
} from "lucide-react";
import { calculateExamTarget } from "@/lib/calculatorUtils";

export default function MarksCalculator() {
  // Assessment components
  const [midTerm1, setMidTerm1] = useState<number>(24);
  const [midTerm1Max, setMidTerm1Max] = useState<number>(30);

  const [midTerm2, setMidTerm2] = useState<number>(26);
  const [midTerm2Max, setMidTerm2Max] = useState<number>(30);

  const [assignmentMarks, setAssignmentMarks] = useState<number>(18);
  const [assignmentMax, setAssignmentMax] = useState<number>(20);

  const [quizMarks, setQuizMarks] = useState<number>(16);
  const [quizMax, setQuizMax] = useState<number>(20);

  // Totals for internal
  const totalInternalObtained = midTerm1 + midTerm2 + assignmentMarks + quizMarks;
  const totalInternalMax = midTerm1Max + midTerm2Max + assignmentMax + quizMax;

  // External exam parameters
  const [externalMaxMarks, setExternalMaxMarks] = useState<number>(100);
  const [internalWeight, setInternalWeight] = useState<number>(40);
  const [externalWeight, setExternalWeight] = useState<number>(60);

  // Target Goal Percentage
  const [targetPercentage, setTargetPercentage] = useState<number>(80);
  const [copied, setCopied] = useState(false);

  const targetResult = calculateExamTarget(
    totalInternalObtained,
    totalInternalMax,
    externalMaxMarks,
    targetPercentage,
    internalWeight,
    externalWeight
  );

  const copyPlan = () => {
    const text = `🎯 StudentTools.in - Exam Target Score Plan\n` +
      `Current Internal Score: ${totalInternalObtained}/${totalInternalMax} (${targetResult.currentInternalPercentage}%)\n` +
      `Target Overall Percentage: ${targetPercentage}%\n` +
      `Required End-Sem Exam Score: ${targetResult.requiredExternalMarks} / ${externalMaxMarks}\n` +
      `Weightage Split: ${internalWeight}% Internal / ${externalWeight}% External\n` +
      `Calculate yours at: https://studenttools.in/marks-calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              End-Sem Target Score Finder
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Marks & Target Score Calculator
            </h1>
            <p className="text-amber-100 text-sm max-w-xl">
              Find out the exact marks you need in your final theory / written exam to secure your desired overall grade or percentage.
            </p>
          </div>

          {/* Quick Result Pill */}
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center min-w-[220px]">
            <div className="text-xs uppercase tracking-wider text-amber-200 font-semibold mb-1">
              Required in Final Exam
            </div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white flex items-baseline justify-center gap-1">
              {targetResult.requiredExternalMarks}
              <span className="text-sm font-semibold text-amber-200">/ {externalMaxMarks}</span>
            </div>
            <div className="mt-2 text-xs font-medium text-amber-200">
              {targetResult.achievable ? (
                <span className="text-emerald-300 font-bold flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Target Achievable!
                </span>
              ) : (
                <span className="text-rose-300 font-bold flex items-center justify-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Score Exceeds Max Marks
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Internal Assessment breakdown */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  1. Internal Assessments & Mid-Terms
                </h3>
                <p className="text-xs text-slate-500">
                  Enter your continuous assessment and sessionals marks.
                </p>
              </div>

              <button
                type="button"
                onClick={copyPlan}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 text-xs font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy Target Plan"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Mid-term 1 */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Mid-Term / Test 1</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={midTerm1}
                    onChange={(e) => setMidTerm1(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-slate-400">/</span>
                  <input
                    type="number"
                    value={midTerm1Max}
                    onChange={(e) => setMidTerm1Max(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-xs text-slate-400">Max</span>
                </div>
              </div>

              {/* Mid-term 2 */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Mid-Term / Test 2</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={midTerm2}
                    onChange={(e) => setMidTerm2(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-slate-400">/</span>
                  <input
                    type="number"
                    value={midTerm2Max}
                    onChange={(e) => setMidTerm2Max(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-xs text-slate-400">Max</span>
                </div>
              </div>

              {/* Assignments */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Assignments & Projects</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={assignmentMarks}
                    onChange={(e) => setAssignmentMarks(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-slate-400">/</span>
                  <input
                    type="number"
                    value={assignmentMax}
                    onChange={(e) => setAssignmentMax(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-xs text-slate-400">Max</span>
                </div>
              </div>

              {/* Quizzes / Attendance Marks */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Quizzes & Attendance</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={quizMarks}
                    onChange={(e) => setQuizMarks(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-slate-400">/</span>
                  <input
                    type="number"
                    value={quizMax}
                    onChange={(e) => setQuizMax(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm text-center"
                  />
                  <span className="text-xs text-slate-400">Max</span>
                </div>
              </div>
            </div>

            {/* Total Internals Pill */}
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Total Internal Marks Accumulated:
              </span>
              <span className="font-extrabold text-base text-amber-600 dark:text-amber-400">
                {totalInternalObtained} / {totalInternalMax} ({targetResult.currentInternalPercentage}%)
              </span>
            </div>

            {/* Weightage settings */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                College Weightage Distribution
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => { setInternalWeight(40); setExternalWeight(60); }}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    internalWeight === 40
                      ? "border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  40% Internal / 60% External
                </button>
                <button
                  type="button"
                  onClick={() => { setInternalWeight(30); setExternalWeight(70); }}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    internalWeight === 30
                      ? "border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  30% Internal / 70% External
                </button>
                <button
                  type="button"
                  onClick={() => { setInternalWeight(50); setExternalWeight(50); }}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    internalWeight === 50
                      ? "border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  50% Internal / 50% External
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Target Setter & Analysis */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              2. Select Your Desired Goal
            </h4>

            {/* Target Percentage Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Desired Overall Score:</span>
                <span className="text-amber-600 font-bold text-base">{targetPercentage}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="95"
                step="1"
                value={targetPercentage}
                onChange={(e) => setTargetPercentage(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </div>

            {/* Quick Goal Presets */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setTargetPercentage(90)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700"
              >
                Grade O (≥90%)
              </button>
              <button
                type="button"
                onClick={() => setTargetPercentage(80)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700"
              >
                Grade A+ (≥80%)
              </button>
              <button
                type="button"
                onClick={() => setTargetPercentage(70)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700"
              >
                Grade A (≥70%)
              </button>
              <button
                type="button"
                onClick={() => setTargetPercentage(50)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700"
              >
                Pass Mark (≥50%)
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Final Exam Paper Maximum Marks
              </label>
              <select
                value={externalMaxMarks}
                onChange={(e) => setExternalMaxMarks(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
              >
                <option value={100}>100 Marks Question Paper</option>
                <option value={75}>75 Marks Question Paper</option>
                <option value={60}>60 Marks Question Paper</option>
                <option value={50}>50 Marks Question Paper</option>
              </select>
            </div>

            {/* Verdict Box */}
            <div className={`p-4 rounded-2xl border text-sm leading-relaxed ${
              targetResult.achievable
                ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200"
                : "bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-200"
            }`}>
              {targetResult.achievable ? (
                <div>
                  <span className="font-bold block mb-1">Goal Plan:</span>
                  To score <strong>{targetPercentage}%</strong> overall, you need to score at least{" "}
                  <strong className="underline text-base font-extrabold">{targetResult.requiredExternalMarks}</strong> out of{" "}
                  {externalMaxMarks} in the final exam paper.
                </div>
              ) : (
                <div>
                  <span className="font-bold block mb-1">Mathematically Out of Reach:</span>
                  Because your internal score is {targetResult.currentInternalPercentage}%, reaching {targetPercentage}% overall would require scoring{" "}
                  <strong>{targetResult.requiredExternalMarks}</strong>, which exceeds the paper&apos;s {externalMaxMarks} maximum marks. Aim for a slightly lower target.
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
