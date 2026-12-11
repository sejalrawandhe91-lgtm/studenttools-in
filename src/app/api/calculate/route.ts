import { NextResponse } from "next/server";
import { calculateCGPA, calculateSGPA, calculateAttendanceStatus, calculateExamTarget, convertCgpaToPercentage, predictTargetSgpa } from "@/lib/calculatorUtils";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    switch (action) {
      case "sgpa": {
        const { subjects } = body;
        if (!Array.isArray(subjects)) {
          return NextResponse.json({ error: "Invalid subjects format" }, { status: 400 });
        }
        const result = calculateSGPA(subjects);
        return NextResponse.json({ success: true, data: result });
      }

      case "cgpa": {
        const { semesters } = body;
        if (!Array.isArray(semesters)) {
          return NextResponse.json({ error: "Invalid semesters format" }, { status: 400 });
        }
        const result = calculateCGPA(semesters);
        return NextResponse.json({ success: true, data: result });
      }

      case "predict-cgpa": {
        const { currentCgpa, completedSemesters, totalSemesters, targetCgpa } = body;
        const result = predictTargetSgpa(
          Number(currentCgpa),
          Number(completedSemesters),
          Number(totalSemesters),
          Number(targetCgpa)
        );
        return NextResponse.json({ success: true, data: result });
      }

      case "percentage": {
        const { cgpa, formulaType, customMultiplier } = body;
        const percentage = convertCgpaToPercentage(Number(cgpa), formulaType, Number(customMultiplier) || 10);
        return NextResponse.json({ success: true, data: { percentage } });
      }

      case "attendance": {
        const { attended, total, target } = body;
        const result = calculateAttendanceStatus(Number(attended), Number(total), Number(target) || 75);
        return NextResponse.json({ success: true, data: result });
      }

      case "exam-target": {
        const { internalObtained, internalMax, externalMax, targetTotalPercent, internalWeight, externalWeight } = body;
        const result = calculateExamTarget(
          Number(internalObtained),
          Number(internalMax),
          Number(externalMax),
          Number(targetTotalPercent),
          Number(internalWeight),
          Number(externalWeight)
        );
        return NextResponse.json({ success: true, data: result });
      }

      default:
        return NextResponse.json({ error: `Unknown action: ${action}` }, { status: 400 });
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
