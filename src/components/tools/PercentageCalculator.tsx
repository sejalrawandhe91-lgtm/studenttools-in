"use client";

import React, { useState } from "react";
import { 
  Percent, 
  Sparkles, 
  TrendingUp, 
  Award, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  RotateCcw,
  BookOpen
} from "lucide-react";
import { convertCgpaToPercentage } from "@/lib/calculatorUtils";

type PercentageTab = "cgpa" | "marks" | "growth" | "quick";

export default function PercentageCalculator() {
  const [activeTab, setActiveTab] = useState<PercentageTab>("cgpa");
  const [copied, setCopied] = useState(false);

  // Tab 1: CGPA to Percentage State
  const [cgpaInput, setCgpaInput] = useState<number>(8.6);
  const [formulaType, setFormulaType] = useState<"cbse" | "vtu" | "mumbai" | "aktu" | "standard" | "custom">("cbse");
  const [customMultiplier, setCustomMultiplier] = useState<number>(9.5);

  const convertedPercentage = convertCgpaToPercentage(cgpaInput, formulaType, customMultiplier);

  // Tab 2: Marks to Percentage State
  const [marksRows, setMarksRows] = useState([
    { id: "1", subject: "Mathematics", obtained: 92, total: 100 },
    { id: "2", subject: "Physics / CS", obtained: 88, total: 100 },
    { id: "3", subject: "Chemistry / Electronics", obtained: 85, total: 100 },
    { id: "4", subject: "English", obtained: 90, total: 100 },
    { id: "5", subject: "Optional Subject", obtained: 95, total: 100 },
  ]);

  const totalObtained = marksRows.reduce((acc, r) => acc + (Number(r.obtained) || 0), 0);
  const totalMax = marksRows.reduce((acc, r) => acc + (Number(r.total) || 0), 0);
  const overallMarksPercent = totalMax > 0 ? Number(((totalObtained / totalMax) * 100).toFixed(2)) : 0;

  const getDivision = (pct: number) => {
    if (pct >= 75) return { label: "First Class with Distinction", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" };
    if (pct >= 60) return { label: "First Division / First Class", color: "text-blue-500 bg-blue-500/10 border-blue-500/20" };
    if (pct >= 50) return { label: "Second Division", color: "text-amber-500 bg-amber-500/10 border-amber-500/20" };
    if (pct >= 33) return { label: "Third Division / Pass", color: "text-slate-500 bg-slate-500/10 border-slate-500/20" };
    return { label: "Needs Improvement", color: "text-rose-500 bg-rose-500/10 border-rose-500/20" };
  };

  // Tab 3: Growth State
  const [oldScore, setOldScore] = useState<number>(75);
  const [newScore, setNewScore] = useState<number>(85);
  const growthDifference = newScore - oldScore;
  const growthPercentage = oldScore > 0 ? Number(((growthDifference / oldScore) * 100).toFixed(2)) : 0;

  // Tab 4: Quick Percentage
  const [quickPercent, setQuickPercent] = useState<number>(25);
  const [quickBase, setQuickBase] = useState<number>(400);
  const quickResult = Number(((quickPercent / 100) * quickBase).toFixed(2));

  const copyResult = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              All-in-One Conversion Engine
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Percentage Calculator Suite
            </h1>
            <p className="text-purple-100 text-sm max-w-xl">
              Convert CGPA to percentage using official CBSE, VTU, Mumbai University formulas, compute marks percentages, or check semester growth.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center min-w-[200px]">
            <div className="text-xs uppercase tracking-wider text-purple-200 font-semibold mb-1">
              {activeTab === "cgpa" ? "Percentage Equivalent" : "Calculated Result"}
            </div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white flex items-baseline justify-center gap-1">
              {activeTab === "cgpa" && `${convertedPercentage}%`}
              {activeTab === "marks" && `${overallMarksPercent}%`}
              {activeTab === "growth" && `${growthPercentage > 0 ? "+" : ""}${growthPercentage}%`}
              {activeTab === "quick" && `${quickResult}`}
            </div>
            <div className="mt-2 text-xs font-medium text-purple-200">
              {activeTab === "cgpa" && `Based on ${formulaType.toUpperCase()} Scale`}
              {activeTab === "marks" && getDivision(overallMarksPercent).label}
              {activeTab === "growth" && `${growthDifference >= 0 ? "Improvement" : "Decrease"} of ${Math.abs(growthDifference)} points`}
              {activeTab === "quick" && `${quickPercent}% of ${quickBase}`}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveTab("cgpa")}
          className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === "cgpa"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Award className="w-4 h-4" />
          <span>CGPA to Percentage</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("marks")}
          className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === "marks"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Percent className="w-4 h-4" />
          <span>Marks to Percentage</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("growth")}
          className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === "growth"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Percentage Growth / Change</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("quick")}
          className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeTab === "quick"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Quick % of Number</span>
        </button>
      </div>

      {/* Tab 1: CGPA to Percentage */}
      {activeTab === "cgpa" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              Convert CGPA to Percentage
            </h3>

            {/* Input Slider & Box */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Enter Your CGPA:</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={cgpaInput}
                  onChange={(e) => setCgpaInput(Math.min(10, Math.max(0, Number(e.target.value))))}
                  className="w-24 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center font-extrabold text-purple-600 text-base"
                />
              </div>
              <input
                type="range"
                min="4.0"
                max="10.0"
                step="0.05"
                value={cgpaInput}
                onChange={(e) => setCgpaInput(Number(e.target.value))}
                className="w-full accent-purple-600"
              />
            </div>

            {/* Formula Options */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Select University / Board Formula
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormulaType("cbse")}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    formulaType === "cbse"
                      ? "border-purple-600 bg-purple-50/60 dark:bg-purple-950/30 text-purple-950 dark:text-purple-200 ring-2 ring-purple-600/20"
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <div className="font-bold text-sm">CBSE / School Board</div>
                  <div className="text-xs text-slate-500 mt-0.5">Formula: CGPA × 9.5</div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormulaType("vtu")}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    formulaType === "vtu"
                      ? "border-purple-600 bg-purple-50/60 dark:bg-purple-950/30 text-purple-950 dark:text-purple-200 ring-2 ring-purple-600/20"
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <div className="font-bold text-sm">VTU Belagavi</div>
                  <div className="text-xs text-slate-500 mt-0.5">Formula: (CGPA - 0.75) × 10</div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormulaType("mumbai")}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    formulaType === "mumbai"
                      ? "border-purple-600 bg-purple-50/60 dark:bg-purple-950/30 text-purple-950 dark:text-purple-200 ring-2 ring-purple-600/20"
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <div className="font-bold text-sm">Mumbai University</div>
                  <div className="text-xs text-slate-500 mt-0.5">Formula: 7.25 × CGPA + 11</div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormulaType("standard")}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    formulaType === "standard"
                      ? "border-purple-600 bg-purple-50/60 dark:bg-purple-950/30 text-purple-950 dark:text-purple-200 ring-2 ring-purple-600/20"
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <div className="font-bold text-sm">Standard 10-Multiplier</div>
                  <div className="text-xs text-slate-500 mt-0.5">Formula: CGPA × 10</div>
                </button>
              </div>
            </div>

            {/* Custom Multiplier option */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setFormulaType("custom")}
                className={`text-xs font-bold underline ${formulaType === "custom" ? "text-purple-600" : "text-slate-500"}`}
              >
                Use Custom Multiplier
              </button>
              {formulaType === "custom" && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Multiplier:</span>
                  <input
                    type="number"
                    step="0.1"
                    value={customMultiplier}
                    onChange={(e) => setCustomMultiplier(Number(e.target.value))}
                    className="w-20 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-center"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Quick Result Card */}
          <div className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Conversion Summary
            </h4>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/60 space-y-2">
              <div className="text-xs text-slate-400">Input CGPA</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">{cgpaInput.toFixed(2)}</div>
              <div className="text-xs text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                Calculated Percentage
              </div>
              <div className="text-3xl font-black text-purple-600 dark:text-purple-400">
                {convertedPercentage}%
              </div>
            </div>

            <button
              type="button"
              onClick={() => copyResult(`CGPA: ${cgpaInput} = ${convertedPercentage}% (${formulaType.toUpperCase()} formula)`)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 font-semibold text-xs border border-purple-200 dark:border-purple-800 hover:bg-purple-100 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied to Clipboard" : "Copy Result"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: Marks to Percentage */}
      {activeTab === "marks" && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Subject-wise Marks Calculator
              </h3>
              <p className="text-xs text-slate-500">
                Enter obtained marks and maximum marks for each subject to get total percentage and board division.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMarksRows([...marksRows, { id: Date.now().toString(), subject: `Subject ${marksRows.length + 1}`, obtained: 80, total: 100 }])}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              Add Subject
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-3">
            {marksRows.map((row, idx) => (
              <div
                key={row.id}
                className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-xs font-bold text-slate-400 w-6">{idx + 1}.</span>
                  <input
                    type="text"
                    value={row.subject}
                    onChange={(e) => setMarksRows(marksRows.map(r => r.id === row.id ? { ...r, subject: e.target.value } : r))}
                    className="font-semibold text-sm bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-400">Obtained:</span>
                    <input
                      type="number"
                      value={row.obtained}
                      onChange={(e) => setMarksRows(marksRows.map(r => r.id === row.id ? { ...r, obtained: Number(e.target.value) } : r))}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold text-sm"
                    />
                  </div>

                  <span className="text-slate-400">/</span>

                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-400">Max:</span>
                    <input
                      type="number"
                      value={row.total}
                      onChange={(e) => setMarksRows(marksRows.map(r => r.id === row.id ? { ...r, total: Number(e.target.value) } : r))}
                      className="w-16 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-bold text-sm"
                    />
                  </div>

                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400 w-16 text-right">
                    {row.total > 0 ? ((row.obtained / row.total) * 100).toFixed(1) : 0}%
                  </span>

                  <button
                    type="button"
                    onClick={() => setMarksRows(marksRows.filter(r => r.id !== row.id))}
                    disabled={marksRows.length <= 1}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-500 disabled:opacity-20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Marks Footer Result */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Total Marks:</span>
                <span className="font-black text-lg text-slate-900 dark:text-white">
                  {totalObtained} / {totalMax}
                </span>
              </div>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
              <div>
                <span className="text-xs text-slate-400 block">Aggregate Percentage:</span>
                <span className="font-black text-2xl text-purple-600 dark:text-purple-400">
                  {overallMarksPercent}%
                </span>
              </div>
            </div>

            <div className={`px-4 py-2 rounded-xl border text-xs font-bold ${getDivision(overallMarksPercent).color}`}>
              {getDivision(overallMarksPercent).label}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Growth Calculator */}
      {activeTab === "growth" && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm max-w-xl mx-auto space-y-6">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            Semester-on-Semester Academic Growth
          </h3>
          <p className="text-xs text-slate-500">
            Compare your previous semester / term marks with current marks to calculate percentage increase or decrease.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Previous Score / Percentage
              </label>
              <input
                type="number"
                value={oldScore}
                onChange={(e) => setOldScore(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                New Score / Percentage
              </label>
              <input
                type="number"
                value={newScore}
                onChange={(e) => setNewScore(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 text-center space-y-1">
            <span className="text-xs uppercase tracking-wider text-purple-600 font-bold">
              Growth Result
            </span>
            <div className="text-3xl font-black text-purple-700 dark:text-purple-300">
              {growthPercentage > 0 ? `+${growthPercentage}%` : `${growthPercentage}%`}
            </div>
            <p className="text-xs text-purple-900 dark:text-purple-200">
              {growthDifference >= 0
                ? `You improved by ${growthDifference.toFixed(1)} marks (${growthPercentage}% increase). Keep it up!`
                : `You decreased by ${Math.abs(growthDifference).toFixed(1)} marks (${growthPercentage}% decrease).`}
            </p>
          </div>
        </div>
      )}

      {/* Tab 4: Quick % of Number */}
      {activeTab === "quick" && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm max-w-xl mx-auto space-y-6">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            Quick Percentage of a Number
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                What is (%)
              </label>
              <input
                type="number"
                value={quickPercent}
                onChange={(e) => setQuickPercent(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Of Total (Number)
              </label>
              <input
                type="number"
                value={quickBase}
                onChange={(e) => setQuickBase(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold text-base"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 text-center space-y-1">
            <span className="text-xs uppercase tracking-wider text-purple-600 font-bold">
              Result
            </span>
            <div className="text-3xl font-black text-purple-700 dark:text-purple-300">
              {quickResult}
            </div>
            <p className="text-xs text-purple-900 dark:text-purple-200">
              {quickPercent}% of {quickBase} = {quickResult}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
