import type { Metadata } from "next";
import MarksCalculator from "@/components/tools/MarksCalculator";

export const metadata: Metadata = {
  title: "Marks & Target Score Calculator - StudentTools.in",
  description: "Calculate required final exam target marks based on internal assessment weightage to secure your desired overall grade.",
};

export default function MarksPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <MarksCalculator />
    </div>
  );
}
