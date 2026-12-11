import type { Metadata } from "next";
import CgpaCalculator from "@/components/tools/CgpaCalculator";

export const metadata: Metadata = {
  title: "CGPA Calculator & Target Predictor - StudentTools.in",
  description: "Calculate cumulative GPA across all semesters, predict required SGPA for target CGPA, and convert to percentage for VTU, Mumbai Univ, CBSE, and AICTE.",
};

export default function CgpaPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <CgpaCalculator />
    </div>
  );
}
