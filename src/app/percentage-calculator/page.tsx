import type { Metadata } from "next";
import PercentageCalculator from "@/components/tools/PercentageCalculator";

export const metadata: Metadata = {
  title: "Percentage Calculator - CGPA to Percentage, Marks & Growth | StudentTools.in",
  description: "Convert CGPA to percentage using CBSE, VTU, Mumbai University formulas, calculate subject marks percentage and semester academic growth.",
};

export default function PercentagePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <PercentageCalculator />
    </div>
  );
}
