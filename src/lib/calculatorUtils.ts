import { 
  SemesterRow, 
  SubjectRow, 
  AttendanceResult, 
  TimetableSubjectInput, 
  TimetableSlot, 
  StudyPlan,
  UnitCategory,
  UnitDefinition 
} from "@/types";

/**
 * SGPA Calculation
 * SGPA = Sum(Credit * GradePoint) / Sum(Credits)
 */
export function calculateSGPA(subjects: SubjectRow[]): { sgpa: number; totalCredits: number; earnedPoints: number } {
  let totalCredits = 0;
  let earnedPoints = 0;

  for (const s of subjects) {
    if (s.credits > 0) {
      totalCredits += s.credits;
      earnedPoints += s.credits * s.gradePoint;
    }
  }

  const sgpa = totalCredits > 0 ? Number((earnedPoints / totalCredits).toFixed(2)) : 0;
  return { sgpa, totalCredits, earnedPoints };
}

/**
 * CGPA Calculation
 * CGPA = Sum(Credit_i * SGPA_i) / Sum(Credit_i)
 */
export function calculateCGPA(semesters: SemesterRow[]): { cgpa: number; totalCredits: number } {
  let totalCredits = 0;
  let totalWeightedSgpa = 0;

  for (const sem of semesters) {
    if (sem.credits > 0 && sem.sgpa >= 0) {
      totalCredits += sem.credits;
      totalWeightedSgpa += sem.credits * sem.sgpa;
    }
  }

  const cgpa = totalCredits > 0 ? Number((totalWeightedSgpa / totalCredits).toFixed(2)) : 0;
  return { cgpa, totalCredits };
}

/**
 * Target CGPA Predictor
 * Calculates the required SGPA in remaining semesters to achieve a target CGPA.
 */
export function predictTargetSgpa(
  currentCgpa: number,
  completedSemesters: number,
  totalSemesters: number,
  targetCgpa: number
): { requiredSgpa: number; possible: boolean; maxPossible: number } {
  const remainingSems = totalSemesters - completedSemesters;
  if (remainingSems <= 0) {
    return { requiredSgpa: currentCgpa, possible: currentCgpa >= targetCgpa, maxPossible: currentCgpa };
  }

  // Assuming equal credit distribution per semester for general prediction
  // target = (completed * current + remaining * required) / total
  const requiredSgpa = ((totalSemesters * targetCgpa) - (completedSemesters * currentCgpa)) / remainingSems;
  const maxPossible = ((completedSemesters * currentCgpa) + (remainingSems * 10)) / totalSemesters;

  return {
    requiredSgpa: Number(requiredSgpa.toFixed(2)),
    possible: requiredSgpa <= 10 && requiredSgpa >= 0,
    maxPossible: Number(maxPossible.toFixed(2)),
  };
}

/**
 * Percentage Conversions
 */
export function convertCgpaToPercentage(
  cgpa: number,
  formulaType: "cbse" | "vtu" | "mumbai" | "aktu" | "standard" | "custom",
  customMultiplier: number = 10
): number {
  if (cgpa <= 0) return 0;
  let result = 0;

  switch (formulaType) {
    case "cbse":
      result = cgpa * 9.5;
      break;
    case "vtu":
    case "aktu":
      result = (cgpa - 0.75) * 10;
      break;
    case "mumbai":
      result = cgpa >= 7 ? 7.25 * cgpa + 11 : 7.1 * cgpa + 12;
      break;
    case "custom":
      result = cgpa * customMultiplier;
      break;
    case "standard":
    default:
      result = cgpa * 10;
      break;
  }

  return Math.min(100, Math.max(0, Number(result.toFixed(2))));
}

/**
 * Attendance & Bunk Calculation
 */
export function calculateAttendanceStatus(
  attended: number,
  total: number,
  targetPercentage: number = 75
): AttendanceResult {
  if (total <= 0) {
    return {
      currentPercentage: 100,
      targetPercentage,
      status: "safe",
      safeBunksRemaining: 0,
      classesNeededToTarget: 0,
      message: "No classes held yet. You are at 100%.",
    };
  }

  const currentPercentage = Number(((attended / total) * 100).toFixed(1));
  const targetFraction = targetPercentage / 100;

  if (currentPercentage >= targetPercentage) {
    // Current is safe: how many consecutive bunks can be taken?
    // attended / (total + x) >= targetFraction => attended >= targetFraction * total + targetFraction * x
    // x <= (attended - targetFraction * total) / targetFraction
    const safeBunks = Math.floor((attended - targetFraction * total) / targetFraction);

    return {
      currentPercentage,
      targetPercentage,
      status: "safe",
      safeBunksRemaining: Math.max(0, safeBunks),
      classesNeededToTarget: 0,
      message: safeBunks > 0 
        ? `Great news! You can safely bunk ${safeBunks} more classes and still stay above ${targetPercentage}%.`
        : `You are right on the edge of ${targetPercentage}%. Do not miss any upcoming classes!`,
    };
  } else {
    // Shortage: how many consecutive classes must be attended?
    // (attended + y) / (total + y) >= targetFraction
    // attended + y >= targetFraction * total + targetFraction * y
    // y * (1 - targetFraction) >= targetFraction * total - attended
    // y >= (targetFraction * total - attended) / (1 - targetFraction)
    const needed = Math.ceil((targetFraction * total - attended) / (1 - targetFraction));

    return {
      currentPercentage,
      targetPercentage,
      status: "shortage",
      safeBunksRemaining: 0,
      classesNeededToTarget: Math.max(1, needed),
      message: `Attention! You need to attend the next ${needed} consecutive classes without missing to reach ${targetPercentage}%.`,
    };
  }
}

/**
 * Internal & External Marks Target Score Calculator
 */
export function calculateExamTarget(
  internalObtained: number,
  internalMax: number,
  externalMax: number,
  targetTotalPercent: number,
  internalWeight: number = 40,
  externalWeight: number = 60
): { requiredExternalMarks: number; achievable: boolean; currentInternalPercentage: number } {
  const currentInternalPct = (internalObtained / internalMax) * 100;
  const currentInternalContribution = (currentInternalPct * internalWeight) / 100;
  
  // targetTotalPercent = internalContribution + (externalScore / externalMax) * externalWeight
  const neededContribution = targetTotalPercent - currentInternalContribution;
  const neededExternalPct = (neededContribution / externalWeight) * 100;
  const rawMarks = (neededExternalPct * externalMax) / 100;
  const requiredExternalMarks = Math.max(0, Number(rawMarks.toFixed(1)));

  return {
    requiredExternalMarks,
    achievable: requiredExternalMarks <= externalMax,
    currentInternalPercentage: Number(currentInternalPct.toFixed(1)),
  };
}

/**
 * Study Timetable Generator Algorithm
 * Creates a balanced study schedule with Pomodoro sessions and breaks.
 */
export function generateSmartTimetable(
  dailyHours: number,
  daysUntilExam: number,
  subjects: TimetableSubjectInput[]
): StudyPlan {
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const weeklySchedule: Record<string, TimetableSlot[]> = {};

  if (subjects.length === 0) {
    return { dailyHours, daysUntilExam, totalSlots: 0, weeklySchedule };
  }

  // Calculate subject weights based on difficulty & priority
  const difficultyWeights = { Hard: 3, Medium: 2, Easy: 1 };
  const weightedSubjects = subjects.map((s) => ({
    ...s,
    weight: difficultyWeights[s.difficulty] * s.priority,
  }));

  const totalWeight = weightedSubjects.reduce((acc, s) => acc + s.weight, 0);

  // Time slot hours (45 min study + 15 min break)
  const slotCountPerDay = Math.min(8, Math.max(1, Math.round(dailyHours)));

  const startHour = 9; // 9:00 AM start

  const buckets: Record<string, TimetableSubjectInput[]> = {};
  weightedSubjects.forEach((s) => {
    buckets[s.id] = [];
    const slotsForSubject = Math.max(1, Math.round((s.weight / totalWeight) * slotCountPerDay * 7));
    for (let i = 0; i < slotsForSubject; i++) {
      buckets[s.id].push(s);
    }
  });

  const subjectQueue: TimetableSubjectInput[] = [];
  let hasMore = true;
  while (hasMore) {
    hasMore = false;
    for (const sub of weightedSubjects) {
      if (buckets[sub.id] && buckets[sub.id].length > 0) {
        subjectQueue.push(buckets[sub.id].shift()!);
        hasMore = true;
      }
    }
  }

  let qIndex = 0;
  let totalSlots = 0;

  daysOfWeek.forEach((day, dayIdx) => {
    weeklySchedule[day] = [];
    let currentHour = startHour + (dayIdx % 2 === 0 ? 0 : 1); // slight shift on alternate days

    for (let slot = 0; slot < slotCountPerDay; slot++) {
      const activeSubject = subjectQueue[qIndex % subjectQueue.length];
      qIndex++;

      const isRevisionDay = day === "Sunday" || (day === "Saturday" && slot >= slotCountPerDay - 2);
      const sessionType = isRevisionDay 
        ? "Revision" 
        : (slot % 2 === 0 ? "Study" : "Problem Solving");

      const startTimeStr = `${currentHour}:00`;
      const endTimeStr = `${currentHour}:45`;

      weeklySchedule[day].push({
        id: `${day}-${slot}`,
        day,
        timeSlot: `${startTimeStr} - ${endTimeStr}`,
        subjectName: activeSubject.name,
        topicTitle: `${sessionType} Module ${((slot + dayIdx) % 5) + 1}`,
        type: sessionType,
        durationMinutes: 45,
        completed: false,
        color: activeSubject.color || "#4f46e5",
      });

      totalSlots++;
      currentHour += 1; // 45 min study + 15 min break advances 1 full hour
    }
  });

  return {
    dailyHours,
    daysUntilExam,
    totalSlots,
    weeklySchedule,
  };
}

/**
 * Engineering Unit Converter Engine
 */
export const UNIT_CATEGORIES: Record<UnitCategory, { title: string; baseUnit: string; units: Record<string, UnitDefinition> }> = {
  pressure: {
    title: "Pressure & Stress",
    baseUnit: "Pa",
    units: {
      Pa: { id: "Pa", name: "Pascal", symbol: "Pa", toBase: (v) => v, fromBase: (v) => v },
      kPa: { id: "kPa", name: "Kilopascal", symbol: "kPa", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      MPa: { id: "MPa", name: "Megapascal (N/mm²)", symbol: "MPa", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
      bar: { id: "bar", name: "Bar", symbol: "bar", toBase: (v) => v * 100000, fromBase: (v) => v / 100000 },
      psi: { id: "psi", name: "Pounds per Square Inch", symbol: "psi", toBase: (v) => v * 6894.76, fromBase: (v) => v / 6894.76 },
      atm: { id: "atm", name: "Standard Atmosphere", symbol: "atm", toBase: (v) => v * 101325, fromBase: (v) => v / 101325 },
      torr: { id: "torr", name: "Torr (mmHg)", symbol: "torr", toBase: (v) => v * 133.322, fromBase: (v) => v / 133.322 },
    },
  },
  force: {
    title: "Force & Weight",
    baseUnit: "N",
    units: {
      N: { id: "N", name: "Newton", symbol: "N", toBase: (v) => v, fromBase: (v) => v },
      kN: { id: "kN", name: "Kilonewton", symbol: "kN", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      dyne: { id: "dyne", name: "Dyne", symbol: "dyn", toBase: (v) => v * 1e-5, fromBase: (v) => v / 1e-5 },
      lbf: { id: "lbf", name: "Pound-force", symbol: "lbf", toBase: (v) => v * 4.44822, fromBase: (v) => v / 4.44822 },
      kgf: { id: "kgf", name: "Kilogram-force", symbol: "kgf", toBase: (v) => v * 9.80665, fromBase: (v) => v / 9.80665 },
    },
  },
  energy: {
    title: "Energy & Work",
    baseUnit: "J",
    units: {
      J: { id: "J", name: "Joule", symbol: "J", toBase: (v) => v, fromBase: (v) => v },
      kJ: { id: "kJ", name: "Kilojoule", symbol: "kJ", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      cal: { id: "cal", name: "Calorie", symbol: "cal", toBase: (v) => v * 4.184, fromBase: (v) => v / 4.184 },
      kcal: { id: "kcal", name: "Kilocalorie", symbol: "kcal", toBase: (v) => v * 4184, fromBase: (v) => v / 4184 },
      kWh: { id: "kWh", name: "Kilowatt-Hour", symbol: "kWh", toBase: (v) => v * 3.6e6, fromBase: (v) => v / 3.6e6 },
      eV: { id: "eV", name: "Electronvolt", symbol: "eV", toBase: (v) => v * 1.60218e-19, fromBase: (v) => v / 1.60218e-19 },
      BTU: { id: "BTU", name: "British Thermal Unit", symbol: "BTU", toBase: (v) => v * 1055.06, fromBase: (v) => v / 1055.06 },
    },
  },
  power: {
    title: "Power",
    baseUnit: "W",
    units: {
      W: { id: "W", name: "Watt", symbol: "W", toBase: (v) => v, fromBase: (v) => v },
      kW: { id: "kW", name: "Kilowatt", symbol: "kW", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      MW: { id: "MW", name: "Megawatt", symbol: "MW", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
      hp: { id: "hp", name: "Mechanical Horsepower", symbol: "hp", toBase: (v) => v * 745.7, fromBase: (v) => v / 745.7 },
      metricHp: { id: "metricHp", name: "Metric Horsepower (PS)", symbol: "PS", toBase: (v) => v * 735.499, fromBase: (v) => v / 735.499 },
    },
  },
  mechanics: {
    title: "Length & Dimensions",
    baseUnit: "m",
    units: {
      m: { id: "m", name: "Meter", symbol: "m", toBase: (v) => v, fromBase: (v) => v },
      mm: { id: "mm", name: "Millimeter", symbol: "mm", toBase: (v) => v * 0.001, fromBase: (v) => v / 0.001 },
      cm: { id: "cm", name: "Centimeter", symbol: "cm", toBase: (v) => v * 0.01, fromBase: (v) => v / 0.01 },
      km: { id: "km", name: "Kilometer", symbol: "km", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      inch: { id: "inch", name: "Inch", symbol: "in", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
      foot: { id: "foot", name: "Foot", symbol: "ft", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
      micron: { id: "micron", name: "Micrometer (µm)", symbol: "µm", toBase: (v) => v * 1e-6, fromBase: (v) => v / 1e-6 },
    },
  },
  temperature: {
    title: "Thermodynamics & Temperature",
    baseUnit: "C",
    units: {
      C: { id: "C", name: "Celsius", symbol: "°C", toBase: (v) => v, fromBase: (v) => v },
      F: { id: "F", name: "Fahrenheit", symbol: "°F", toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
      K: { id: "K", name: "Kelvin", symbol: "K", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
      R: { id: "R", name: "Rankine", symbol: "°R", toBase: (v) => ((v - 491.67) * 5) / 9, fromBase: (v) => ((v + 273.15) * 9) / 5 },
    },
  },
  electrical: {
    title: "Electrical Units",
    baseUnit: "base",
    units: {
      V: { id: "V", name: "Volt (Voltage)", symbol: "V", toBase: (v) => v, fromBase: (v) => v },
      mV: { id: "mV", name: "Millivolt", symbol: "mV", toBase: (v) => v * 0.001, fromBase: (v) => v / 0.001 },
      kV: { id: "kV", name: "Kilovolt", symbol: "kV", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      A: { id: "A", name: "Ampere (Current)", symbol: "A", toBase: (v) => v, fromBase: (v) => v },
      mA: { id: "mA", name: "Milliampere", symbol: "mA", toBase: (v) => v * 0.001, fromBase: (v) => v / 0.001 },
      ohm: { id: "ohm", name: "Ohm (Resistance)", symbol: "Ω", toBase: (v) => v, fromBase: (v) => v },
      kohm: { id: "kohm", name: "Kiloohm", symbol: "kΩ", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      Mohm: { id: "Mohm", name: "Megaohm", symbol: "MΩ", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
    },
  },
  data: {
    title: "Computer Science & Digital Storage",
    baseUnit: "B",
    units: {
      bit: { id: "bit", name: "Bit", symbol: "b", toBase: (v) => v / 8, fromBase: (v) => v * 8 },
      B: { id: "B", name: "Byte", symbol: "B", toBase: (v) => v, fromBase: (v) => v },
      KB: { id: "KB", name: "Kilobyte (Decimal)", symbol: "KB", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      MB: { id: "MB", name: "Megabyte (Decimal)", symbol: "MB", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
      GB: { id: "GB", name: "Gigabyte (Decimal)", symbol: "GB", toBase: (v) => v * 1e9, fromBase: (v) => v / 1e9 },
      TB: { id: "TB", name: "Terabyte (Decimal)", symbol: "TB", toBase: (v) => v * 1e12, fromBase: (v) => v / 1e12 },
      KiB: { id: "KiB", name: "Kibibyte (Binary 1024)", symbol: "KiB", toBase: (v) => v * 1024, fromBase: (v) => v / 1024 },
      MiB: { id: "MiB", name: "Mebibyte (Binary)", symbol: "MiB", toBase: (v) => v * 1048576, fromBase: (v) => v / 1048576 },
      GiB: { id: "GiB", name: "Gibibyte (Binary)", symbol: "GiB", toBase: (v) => v * 1073741824, fromBase: (v) => v / 1073741824 },
    },
  },
};
