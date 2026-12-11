"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { 
  CalendarCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  RotateCcw, 
  ShieldCheck, 
  HelpCircle,
  Copy,
  Check
} from "lucide-react";
import { calculateAttendanceStatus } from "@/lib/calculatorUtils";
import { AttendanceSubject } from "@/types";

export default function AttendanceCalculator() {
  const [attended, setAttended] = useState<number>(36);
  const [total, setTotal] = useState<number>(42);
  const [target, setTarget] = useState<number>(75);
  const [copied, setCopied] = useState(false);

  // Subject-wise tracker
  const [subjects, setSubjects] = useState<AttendanceSubject[]>([
    { id: "1", name: "Data Structures", attended: 24, total: 28 },
    { id: "2", name: "Operating Systems", attended: 20, total: 26 },
    { id: "3", name: "Computer Networks", attended: 22, total: 25 },
    { id: "4", name: "Mathematics", attended: 18, total: 28 },
  ]);

  // Load saved subjects from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("st_attendance_subjects");
      if (saved) {
        setSubjects(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save subjects to localStorage
  const saveSubjects = (newSubs: AttendanceSubject[]) => {
    setSubjects(newSubs);
    try {
      localStorage.setItem("st_attendance_subjects", JSON.stringify(newSubs));
    } catch {
      // ignore
    }
  };

  const status = calculateAttendanceStatus(attended, total, target);

  useEffect(() => {
    if (status.currentPercentage >= 85 && total >= 20) {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // fallback
      }
    }
  }, [status.currentPercentage, total]);

  const addSubject = () => {
    const newSub: AttendanceSubject = {
      id: Date.now().toString(),
      name: `Subject ${subjects.length + 1}`,
      attended: 10,
      total: 12,
    };
    saveSubjects([...subjects, newSub]);
  };

  const removeSubject = (id: string) => {
    saveSubjects(subjects.filter((s) => s.id !== id));
  };

  const markAttendance = (id: string, type: "present" | "absent") => {
    const updated = subjects.map((s) => {
      if (s.id === id) {
        if (type === "present") {
          return { ...s, attended: s.attended + 1, total: s.total + 1 };
        } else {
          return { ...s, total: s.total + 1 };
        }
      }
      return s;
    });
    saveSubjects(updated);
  };

  const copyStatus = () => {
    const text = `📋 StudentTools.in - Attendance Report\n` +
      `Current Attendance: ${status.currentPercentage}% (${attended}/${total} classes)\n` +
      `Required Cutoff: ${target}%\n` +
      `Status: ${status.status === "safe" ? `Safe! Can bunk ${status.safeBunksRemaining} classes` : `Shortage! Must attend ${status.classesNeededToTarget} classes`}\n` +
      `Calculate yours at: https://studenttools.in/attendance-calculator`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Smart Bunk & Attendance Planner
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Attendance & Bunk Calculator
            </h1>
            <p className="text-emerald-100 text-sm max-w-xl">
              Find out if you are safe to bunk tomorrow&apos;s lectures or how many consecutive classes you must attend to beat the 75% or 80% college cutoff.
            </p>
          </div>

          {/* Quick Result Pill */}
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center min-w-[220px]">
            <div className="text-xs uppercase tracking-wider text-emerald-200 font-semibold mb-1">
              Current Attendance
            </div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-white flex items-baseline justify-center gap-1">
              {status.currentPercentage}%
            </div>
            <div className="mt-2 text-xs font-medium text-emerald-200 flex items-center justify-center gap-1">
              {status.status === "safe" ? (
                <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Above {target}% Cutoff
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Below {target}% Cutoff
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Calculator Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Main Calculator Inputs & Status */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  Quick Attendance Calculator
                </h3>
                <p className="text-xs text-slate-500">
                  Enter your present lectures and total lectures held so far.
                </p>
              </div>

              <button
                type="button"
                onClick={copyStatus}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-xs font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Share Status"}</span>
              </button>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Classes Attended (Present)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max={total}
                    value={attended}
                    onChange={(e) => setAttended(Math.min(total, Math.max(0, Number(e.target.value))))}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="absolute right-3 top-3 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAttended(attended + 1);
                        setTotal(total + 1);
                      }}
                      className="px-2 py-1 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold"
                    >
                      +1 Present
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Total Classes Held
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={total}
                    onChange={(e) => setTotal(Math.max(1, Number(e.target.value)))}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="absolute right-3 top-3 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setTotal(total + 1)}
                      className="px-2 py-1 rounded bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-300 text-xs font-bold"
                    >
                      +1 Bunk
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-700 dark:text-slate-300">Minimum Required Attendance (%):</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-base">{target}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                step="5"
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                <span>65% (Relaxed)</span>
                <span>75% (Standard University)</span>
                <span>80% (Strict Colleges)</span>
                <span>85% (Medical/Strict)</span>
              </div>
            </div>

            {/* Status Feedback Result Card */}
            <div className={`p-5 rounded-3xl border ${
              status.status === "safe"
                ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-100"
                : "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-100"
            }`}>
              <div className="flex items-start gap-3">
                {status.status === "safe" ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="font-bold text-sm">
                    {status.status === "safe" ? "You Are in the Safe Zone!" : "Attendance Shortage Alert!"}
                  </div>
                  <div className="text-xs leading-relaxed opacity-90">
                    {status.message}
                  </div>

                  {status.status === "safe" && status.safeBunksRemaining > 0 && (
                    <div className="pt-2 text-2xl font-black text-emerald-700 dark:text-emerald-300 flex items-baseline gap-2">
                      <span>{status.safeBunksRemaining}</span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Lectures can be safely skipped
                      </span>
                    </div>
                  )}

                  {status.status === "shortage" && (
                    <div className="pt-2 text-2xl font-black text-amber-700 dark:text-amber-300 flex items-baseline gap-2">
                      <span>{status.classesNeededToTarget}</span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Consecutive lectures must be attended
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: 75% Rule Guide & Tips */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                How It Is Calculated
              </h4>
            </div>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                  Safe Bunk Formula:
                </span>
                <code className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  Bunks = ⌊(Attended - (Target% × Total)) / Target%⌋
                </code>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                  Recovery Classes Needed:
                </span>
                <code className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
                  Classes = ⌈((Target% × Total) - Attended) / (1 - Target%)⌉
                </code>
              </div>

              <p>
                Most Indian universities (AICTE, UGC, VTU, Mumbai Univ, AKTU) mandate <strong>75% minimum attendance</strong> to qualify for end-semester exams. 
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subject-by-Subject Semester Tracker */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Subject-wise Semester Tracker
            </h3>
            <p className="text-xs text-slate-500">
              Track attendance individually per subject with instant 1-click &ldquo;Present&rdquo; / &ldquo;Bunk&rdquo; buttons. Saved locally on your device.
            </p>
          </div>

          <button
            type="button"
            onClick={addSubject}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            Add Subject
          </button>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {subjects.map((sub) => {
            const subStatus = calculateAttendanceStatus(sub.attended, sub.total, target);
            return (
              <div
                key={sub.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={sub.name}
                    onChange={(e) => {
                      const updated = subjects.map(s => s.id === sub.id ? { ...s, name: e.target.value } : s);
                      saveSubjects(updated);
                    }}
                    className="font-bold text-sm bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-emerald-500 focus:outline-none text-slate-800 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => removeSubject(sub.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    Attended: <strong className="text-slate-800 dark:text-slate-200">{sub.attended}/{sub.total}</strong>
                  </span>
                  <span className={`font-black text-sm ${subStatus.currentPercentage >= target ? "text-emerald-600" : "text-amber-600"}`}>
                    {subStatus.currentPercentage}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${subStatus.currentPercentage >= target ? "bg-emerald-500" : "bg-amber-500"}`}
                    style={{ width: `${Math.min(100, subStatus.currentPercentage)}%` }}
                  />
                </div>

                {/* Quick Action Buttons */}
                <div className="flex items-center justify-between pt-1">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {subStatus.status === "safe"
                      ? `${subStatus.safeBunksRemaining} bunks safe`
                      : `Attend ${subStatus.classesNeededToTarget} classes`}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => markAttendance(sub.id, "present")}
                      className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-200 transition-colors"
                    >
                      + Present
                    </button>
                    <button
                      type="button"
                      onClick={() => markAttendance(sub.id, "absent")}
                      className="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-200 transition-colors"
                    >
                      + Bunk
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
