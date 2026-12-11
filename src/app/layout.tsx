import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "StudentTools.in - Free Academic Toolkit, Calculators & Resume Builder",
  description: "All-in-one academic suite for college & school students: CGPA Calculator, SGPA Calculator, Percentage, 75% Attendance & Bunk Planner, Marks Target, Study Timetable Generator, Engineering Unit Converter, and ATS Resume Builder.",
  keywords: [
    "CGPA Calculator",
    "SGPA Calculator",
    "Percentage Calculator",
    "Attendance Calculator",
    "Bunk Calculator",
    "CBSE CGPA to Percentage",
    "VTU CGPA to Percentage",
    "Engineering Unit Converter",
    "Study Timetable Generator",
    "Student Resume Builder",
    "StudentTools.in"
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-indigo-500 selection:text-white">
        <Navbar />
        <main className="flex-1 pb-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
