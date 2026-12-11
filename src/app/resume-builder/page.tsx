import type { Metadata } from "next";
import ResumeBuilder from "@/components/tools/ResumeBuilder";

export const metadata: Metadata = {
  title: "Student Resume Builder (ATS-Friendly Free PDF) - StudentTools.in",
  description: "Create a modern, ATS-compliant resume for college internships, fresher campus placements, and school students with instant PDF download.",
};

export default function ResumePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <ResumeBuilder />
    </div>
  );
}
