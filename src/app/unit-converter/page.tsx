import type { Metadata } from "next";
import UnitConverter from "@/components/tools/UnitConverter";

export const metadata: Metadata = {
  title: "Engineering Unit Converter (Pressure, Energy, Force, CS) - StudentTools.in",
  description: "Free online engineering unit converter for Thermodynamics, Mechanics, Power, Electrical circuits, and Computer Science data units with step-by-step formulas.",
};

export default function UnitConverterPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <UnitConverter />
    </div>
  );
}
