import type { Metadata } from "next";
import AttendanceCalculator from "@/components/tools/AttendanceCalculator";

export const metadata: Metadata = {
  title: "Attendance & Bunk Calculator (75% Rule) - StudentTools.in",
  description: "Calculate how many classes you can safely bunk or how many you must attend to maintain 75% or 80% attendance in college.",
};

export default function AttendancePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <AttendanceCalculator />
    </div>
  );
}
