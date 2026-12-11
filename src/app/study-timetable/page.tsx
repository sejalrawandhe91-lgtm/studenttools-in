import type { Metadata } from "next";
import TimetableGenerator from "@/components/tools/TimetableGenerator";

export const metadata: Metadata = {
  title: "Study Timetable Generator (Pomodoro & Spaced Repetition) - StudentTools.in",
  description: "Generate a smart weekly exam study plan with Pomodoro intervals, difficulty weighting, and Google Calendar (.ics) export.",
};

export default function TimetablePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <TimetableGenerator />
    </div>
  );
}
