"use client";

import React, { useState } from "react";
import { 
  Clock, 
  Sparkles, 
  Calendar, 
  Plus, 
  Trash2, 
  Download, 
  Printer, 
  CheckCircle2, 
  Circle, 
  RotateCcw,
  BookOpen,
  Coffee,
  Check
} from "lucide-react";
import { TimetableSubjectInput, StudyPlan, TimetableSlot } from "@/types";
import { generateSmartTimetable } from "@/lib/calculatorUtils";

export default function TimetableGenerator() {
  const [dailyHours, setDailyHours] = useState<number>(4);
  const [daysUntilExam, setDaysUntilExam] = useState<number>(21);
  const [activeDay, setActiveDay] = useState<string>("Monday");
  const [downloadingIcs, setDownloadingIcs] = useState(false);

  const [subjects, setSubjects] = useState<TimetableSubjectInput[]>([
    { id: "1", name: "Operating Systems", difficulty: "Hard", priority: 3, topicsCount: 5, color: "#6366f1" },
    { id: "2", name: "Data Structures & Algos", difficulty: "Hard", priority: 3, topicsCount: 6, color: "#3b82f6" },
    { id: "3", name: "Computer Networks", difficulty: "Medium", priority: 2, topicsCount: 4, color: "#06b6d4" },
    { id: "4", name: "Engineering Mathematics", difficulty: "Hard", priority: 3, topicsCount: 5, color: "#ec4899" },
    { id: "5", name: "Technical Communication", difficulty: "Easy", priority: 1, topicsCount: 3, color: "#10b981" },
  ]);

  const [plan, setPlan] = useState<StudyPlan>(() => 
    generateSmartTimetable(4, 21, subjects)
  );

  const handleRegenerate = () => {
    const newPlan = generateSmartTimetable(dailyHours, daysUntilExam, subjects);
    setPlan(newPlan);
  };

  const toggleSlotCompletion = (day: string, slotId: string) => {
    const updatedSchedule = { ...plan.weeklySchedule };
    const daySlots = updatedSchedule[day] || [];
    updatedSchedule[day] = daySlots.map((slot) => {
      if (slot.id === slotId) {
        return { ...slot, completed: !slot.completed };
      }
      return slot;
    });
    setPlan({ ...plan, weeklySchedule: updatedSchedule });
  };

  const addSubject = () => {
    const colors = ["#6366f1", "#3b82f6", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6"];
    const newColor = colors[subjects.length % colors.length];
    setSubjects([
      ...subjects,
      {
        id: Date.now().toString(),
        name: `Subject ${subjects.length + 1}`,
        difficulty: "Medium",
        priority: 2,
        topicsCount: 4,
        color: newColor,
      },
    ]);
  };

  const removeSubject = (id: string) => {
    if (subjects.length <= 1) return;
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  const downloadCalendarFile = async () => {
    setDownloadingIcs(true);
    try {
      const res = await fetch("/api/timetable/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dailyHours, daysUntilExam, subjects, format: "ics" }),
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "studenttools-study-schedule.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      // fallback
    } finally {
      setDownloadingIcs(false);
    }
  };

  const printTimetable = () => {
    window.print();
  };

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const currentDaySlots = plan.weeklySchedule[activeDay] || [];
  const completedCount = currentDaySlots.filter((s) => s.completed).length;

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden no-print">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Smart Study Scheduler
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Study Timetable Generator
            </h1>
            <p className="text-sky-100 text-sm max-w-xl">
              Generate an intelligent weekly study timetable with built-in Pomodoro blocks, spaced revision intervals, and one-click calendar export (.ics).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <button
              type="button"
              onClick={downloadCalendarFile}
              disabled={downloadingIcs}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg hover:bg-sky-50 transition-colors disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-sky-600" />
              <span>{downloadingIcs ? "Exporting..." : "Sync to Google Calendar (.ics)"}</span>
            </button>

            <button
              type="button"
              onClick={printTimetable}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Schedule</span>
            </button>
          </div>
        </div>
      </div>

      {/* Configuration Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
        {/* Study Parameters */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Schedule Parameters
          </h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between items-center text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                <span>Daily Study Time:</span>
                <span className="font-bold text-sky-600 text-sm">{dailyHours} Hours/Day</span>
              </div>
              <input
                type="range"
                min="2"
                max="8"
                step="1"
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>2h (Light)</span>
                <span>4h (Balanced)</span>
                <span>8h (Exam Crunch)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Days Remaining Until Exams
              </label>
              <input
                type="number"
                min="1"
                max="180"
                value={daysUntilExam}
                onChange={(e) => setDaysUntilExam(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
              />
            </div>

            <button
              type="button"
              onClick={handleRegenerate}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-500/20 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              <span>Regenerate Schedule</span>
            </button>
          </div>
        </div>

        {/* Subjects Manager */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Subjects & Difficulty Ratings ({subjects.length})
            </h3>
            <button
              type="button"
              onClick={addSubject}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 text-slate-700 dark:text-slate-200 text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Subject
            </button>
          </div>

          <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
            {subjects.map((sub) => (
              <div
                key={sub.id}
                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60"
              >
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: sub.color }} />
                  <input
                    type="text"
                    value={sub.name}
                    onChange={(e) => setSubjects(subjects.map(s => s.id === sub.id ? { ...s, name: e.target.value } : s))}
                    className="font-semibold text-xs bg-transparent border-0 border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none flex-1"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={sub.difficulty}
                    onChange={(e) => setSubjects(subjects.map(s => s.id === sub.id ? { ...s, difficulty: e.target.value as any } : s))}
                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <option value="Hard">Hard (3x Weight)</option>
                    <option value="Medium">Medium (2x Weight)</option>
                    <option value="Easy">Easy (1x Weight)</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => removeSubject(sub.id)}
                    disabled={subjects.length <= 1}
                    className="p-1 rounded text-slate-400 hover:text-rose-500 disabled:opacity-20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timetable Schedule Display */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden print-container">
        {/* Printable Header (Visible only when printed) */}
        <div className="hidden print-only p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold">StudentTools.in - Weekly Study Schedule</h2>
          <p className="text-xs text-slate-500">
            Daily Study: {dailyHours} Hours • Exam in: {daysUntilExam} Days • Pomodoro Technique (45m study + 15m break)
          </p>
        </div>

        {/* Day Selector Tabs */}
        <div className="border-b border-slate-200 dark:border-slate-800 px-6 pt-4 flex items-center justify-between overflow-x-auto no-print">
          <div className="flex space-x-2">
            {daysOfWeek.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setActiveDay(day)}
                className={`px-4 py-2 rounded-t-xl text-xs font-bold transition-all border-b-2 ${
                  activeDay === day
                    ? "border-sky-600 text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="text-xs font-semibold text-slate-500 hidden sm:block">
            {completedCount}/{currentDaySlots.length} Sessions Completed
          </div>
        </div>

        {/* Schedule Slots List */}
        <div className="p-6 space-y-3">
          {currentDaySlots.map((slot) => (
            <div
              key={slot.id}
              onClick={() => toggleSlotCompletion(activeDay, slot.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                slot.completed
                  ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 opacity-70"
                  : "bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-sky-400"
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="flex-shrink-0"
                  aria-label="Toggle completion"
                >
                  {slot.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                  )}
                </button>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-bold text-sm text-slate-900 dark:text-white"
                      style={{ color: slot.completed ? undefined : slot.color }}
                    >
                      {slot.subjectName}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {slot.type}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {slot.topicTitle} • 45 mins focused study + 15 mins break
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <Clock className="w-3.5 h-3.5 text-sky-500" />
                <span>{slot.timeSlot}</span>
              </div>
            </div>
          ))}

          {currentDaySlots.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <Coffee className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-sm font-semibold">Rest day scheduled! Recharge your brain.</p>
            </div>
          )}
        </div>

        {/* Timetable Tips Banner */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2 no-print">
          <span>💡 Tip: Click on any slot to check it off as done! Use 15-minute breaks to walk or hydrate.</span>
          <span className="font-semibold text-sky-600 dark:text-sky-400">Pomodoro 45/15 Rule</span>
        </div>
      </div>
    </div>
  );
}
