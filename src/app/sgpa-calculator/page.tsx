import type { Metadata } from "next";
import SgpaCalculator from "@/components/tools/SgpaCalculator";

export const metadata: Metadata = {
  title: "SGPA Calculator - Semester Grade Point Average | StudentTools.in",
  description: "Calculate SGPA easily with university grading scales (UGC, AICTE, VTU, Mumbai Univ, Anna Univ, CBSE) and course credits.",
};

export default function SgpaPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SgpaCalculator />
    </div>
  );
}
