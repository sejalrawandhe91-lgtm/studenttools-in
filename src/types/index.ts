export type UniversityScale = 
  | "10-point-ugc" 
  | "10-point-vtu" 
  | "10-point-mumbai" 
  | "10-point-aktu" 
  | "10-point-anna" 
  | "4-point-us" 
  | "cbse-school";

export interface GradeEntry {
  letter: string;
  points: number;
  minMarks?: number;
  description: string;
}

export interface SubjectRow {
  id: string;
  name: string;
  credits: number;
  grade: string;
  gradePoint: number;
}

export interface SemesterRow {
  id: string;
  semNumber: number;
  sgpa: number;
  credits: number;
}

// Attendance Types
export interface AttendanceSubject {
  id: string;
  name: string;
  attended: number;
  total: number;
}

export interface AttendanceResult {
  currentPercentage: number;
  targetPercentage: number;
  status: "safe" | "shortage" | "on_track";
  safeBunksRemaining: number;
  classesNeededToTarget: number;
  message: string;
}

// Timetable Types
export interface TimetableSubjectInput {
  id: string;
  name: string;
  difficulty: "Easy" | "Medium" | "Hard";
  priority: 1 | 2 | 3; // 3 highest
  topicsCount: number;
  color: string;
}

export interface TimetableSlot {
  id: string;
  day: string;
  timeSlot: string;
  subjectName: string;
  topicTitle: string;
  type: "Study" | "Revision" | "Problem Solving" | "Break";
  durationMinutes: number;
  completed: boolean;
  color: string;
}

export interface StudyPlan {
  dailyHours: number;
  daysUntilExam: number;
  totalSlots: number;
  weeklySchedule: Record<string, TimetableSlot[]>;
}

// Engineering Converter Types
export type UnitCategory = 
  | "pressure" 
  | "force" 
  | "energy" 
  | "power" 
  | "mechanics" 
  | "temperature" 
  | "electrical" 
  | "data";

export interface UnitDefinition {
  id: string;
  name: string;
  symbol: string;
  toBase: (val: number) => number;
  fromBase: (val: number) => number;
  formulaNote?: string;
}

// Resume Types
export interface ResumeData {
  template: "modern" | "classic" | "minimal";
  personal: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    portfolioUrl?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    summary: string;
  };
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startYear: string;
    endYear: string;
    scoreType: "CGPA" | "Percentage";
    score: string;
  }>;
  skills: {
    programming: string[];
    frameworksAndTools: string[];
    coreConcepts: string[];
    softSkills: string[];
  };
  projects: Array<{
    id: string;
    title: string;
    roleOrCategory: string;
    technologies: string[];
    liveLink?: string;
    githubLink?: string;
    points: string[];
  }>;
  experience: Array<{
    id: string;
    company: string;
    role: string;
    location: string;
    startDate: string;
    endDate: string;
    points: string[];
  }>;
  certifications: Array<{
    id: string;
    title: string;
    issuer: string;
    year: string;
    credentialUrl?: string;
  }>;
  achievements: string[];
}
