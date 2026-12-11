"use client";

import React, { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { 
  FileText, 
  Sparkles, 
  Download, 
  Printer, 
  Plus, 
  Trash2, 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Link2, 
  Check, 
  Layers, 
  Eye, 
  Edit3,
  RotateCcw
} from "lucide-react";
import { ResumeData } from "@/types";

const SAMPLE_CS_STUDENT: ResumeData = {
  template: "modern",
  personal: {
    fullName: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Bengaluru, India",
    portfolioUrl: "https://aaravsharma.dev",
    githubUrl: "https://github.com/aaravsharma",
    linkedinUrl: "https://linkedin.com/in/aaravsharma",
    summary: "Motivated 3rd year Computer Science Engineering student with strong problem-solving skills in Data Structures, Algorithms, and Full-Stack Web Development. Looking for a Software Engineering Internship.",
  },
  education: [
    {
      id: "1",
      institution: "National Institute of Technology (NIT)",
      degree: "B.Tech in Computer Science and Engineering",
      fieldOfStudy: "Computer Science",
      startYear: "2023",
      endYear: "2027",
      scoreType: "CGPA",
      score: "8.85 / 10.0",
    },
    {
      id: "2",
      institution: "Delhi Public School",
      degree: "CBSE Class XII (Senior Secondary)",
      fieldOfStudy: "Physics, Chemistry, Mathematics & CS",
      startYear: "2021",
      endYear: "2023",
      scoreType: "Percentage",
      score: "95.4%",
    },
  ],
  skills: {
    programming: ["C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"],
    frameworksAndTools: ["React.js", "Next.js", "Node.js", "Express", "Tailwind CSS", "Git & GitHub", "Docker"],
    coreConcepts: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Object Oriented Design"],
    softSkills: ["Fast Learner", "Team Collaboration", "Technical Writing"],
  },
  projects: [
    {
      id: "1",
      title: "Real-Time Collaborative Code Editor",
      roleOrCategory: "Full-Stack Project",
      technologies: ["React", "Node.js", "Socket.io", "Monaco Editor"],
      githubLink: "https://github.com/aaravsharma/code-collab",
      points: [
        "Architected a real-time web code editor supporting multi-user simultaneous editing with low-latency WebSockets.",
        "Implemented syntax highlighting for 10+ languages and integrated an isolated code execution engine using Docker.",
        "Reduced synchronization conflict rate by 40% using operational transformation logic.",
      ],
    },
    {
      id: "2",
      title: "Smart Campus Lost & Found Portal",
      roleOrCategory: "Web App",
      technologies: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
      githubLink: "https://github.com/aaravsharma/campus-found",
      points: [
        "Built and launched a campus portal used by 2,000+ students to report and claim lost items.",
        "Integrated college SSO authentication and automated email alerts for claimed items.",
      ],
    },
  ],
  experience: [
    {
      id: "1",
      company: "TechNova Solutions",
      role: "Frontend Developer Intern",
      location: "Remote",
      startDate: "June 2024",
      endDate: "August 2024",
      points: [
        "Developed 15+ responsive React components with TypeScript and Tailwind CSS.",
        "Improved website Core Web Vitals, decreasing LCP by 28% and boosting Lighthouse score to 96.",
      ],
    },
  ],
  certifications: [
    {
      id: "1",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2024",
    },
    {
      id: "2",
      title: "Meta Front-End Developer Specialization",
      issuer: "Coursera",
      year: "2023",
    },
  ],
  achievements: [
    "Winner - Smart India Hackathon (College Internal Round) 2024",
    "Knight on LeetCode (Rating: 1850+, 400+ algorithmic problems solved)",
    "Head of Technical Events, College ACM Student Chapter (Organized hackathon for 500+ participants)",
  ],
};

const SAMPLE_MECHANICAL_STUDENT: ResumeData = {
  template: "classic",
  personal: {
    fullName: "Rohan Varma",
    email: "rohan.varma@example.com",
    phone: "+91 91234 56789",
    location: "Pune, India",
    portfolioUrl: "https://rohanvarma-portfolio.in",
    linkedinUrl: "https://linkedin.com/in/rohanvarma",
    summary: "Detail-oriented Mechanical Engineering undergraduate with practical expertise in CAD modeling (SolidWorks, AutoCAD), Finite Element Analysis (ANSYS), and robotics prototyping.",
  },
  education: [
    {
      id: "1",
      institution: "College of Engineering Pune (COEP)",
      degree: "B.Tech in Mechanical Engineering",
      fieldOfStudy: "Mechanical Engineering",
      startYear: "2023",
      endYear: "2027",
      scoreType: "CGPA",
      score: "8.42 / 10.0",
    },
  ],
  skills: {
    programming: ["Python (Engineering Math)", "MATLAB", "C"],
    frameworksAndTools: ["SolidWorks", "AutoCAD", "ANSYS Workbench", "CATIA", "3D Printing / Cura"],
    coreConcepts: ["Thermodynamics", "Fluid Mechanics", "Strength of Materials", "Kinematics of Machinery"],
    softSkills: ["Project Management", "Hands-on Prototyping"],
  },
  projects: [
    {
      id: "1",
      title: "Formula Student Racecar Chassis Optimization",
      roleOrCategory: "Team BAJA SAE",
      technologies: ["SolidWorks", "ANSYS Mechanical", "TIG Welding"],
      points: [
        "Designed tubular spaceframe chassis adhering to SAE safety regulations, reducing chassis weight by 14%.",
        "Conducted torsional rigidity simulations in ANSYS, validating torsional stiffness of 1800 Nm/deg.",
      ],
    },
  ],
  experience: [
    {
      id: "1",
      company: "Tata Motors Supplier Partner",
      role: "Manufacturing Intern",
      location: "Pune, India",
      startDate: "May 2024",
      endDate: "July 2024",
      points: [
        "Shadowed CNC machining and sheet metal stamping processes on production lines.",
        "Documented quality inspection SOPs, reducing assembly fitting rework by 12%.",
      ],
    },
  ],
  certifications: [
    {
      id: "1",
      title: "Certified SolidWorks Associate (CSWA)",
      issuer: "Dassault Systèmes",
      year: "2024",
    },
  ],
  achievements: [
    "Design Lead - SAE Collegiate Club COEP",
    "Secured Rank 3 in National CAD Modeling Challenge 2023",
  ],
};

const SAMPLE_SCHOOL_STUDENT: ResumeData = {
  template: "minimal",
  personal: {
    fullName: "Priya Nair",
    email: "priya.nair@school.in",
    phone: "+91 99887 76655",
    location: "Kochi, Kerala, India",
    linkedinUrl: "https://linkedin.com/in/priyanair-student",
    summary: "High School Senior with passion for STEM, debate, and community leadership. Academic honors student seeking admission into undergraduate Engineering / Computer Science programs.",
  },
  education: [
    {
      id: "1",
      institution: "Kendriya Vidyalaya Kochi",
      degree: "CBSE Class 12 (Science Stream)",
      fieldOfStudy: "PCM + Computer Science",
      startYear: "2023",
      endYear: "2025",
      scoreType: "Percentage",
      score: "96.2% (Class 10 CBSE: 98%)",
    },
  ],
  skills: {
    programming: ["Python", "HTML", "CSS", "SQL"],
    frameworksAndTools: ["GitHub", "VS Code", "Canva", "MS Excel"],
    coreConcepts: ["Calculus", "Physics", "Computer Science Principles"],
    softSkills: ["Public Speaking", "Event Organizing", "Debate"],
  },
  projects: [
    {
      id: "1",
      title: "Community Water Quality Sensor Prototype",
      roleOrCategory: "Science Fair Project",
      technologies: ["Arduino", "pH Sensor", "Python"],
      points: [
        "Constructed a low-cost IoT water purity detector testing pH and TDS levels across 20 neighborhood wells.",
        "Awarded 1st place in Regional CBSE Science Exhibition 2024.",
      ],
    },
  ],
  experience: [
    {
      id: "1",
      company: "Rotaract Youth Club",
      role: "Student Volunteer Lead",
      location: "Kochi",
      startDate: "2023",
      endDate: "Present",
      points: [
        "Organized book donation drive collecting 1,200+ textbooks for rural primary school libraries.",
      ],
    },
  ],
  certifications: [
    {
      id: "1",
      title: "CS50: Introduction to Computer Science",
      issuer: "Harvard edX",
      year: "2024",
    },
  ],
  achievements: [
    "President, School Model United Nations (MUN) Society",
    "National Science Olympiad (NSO) Gold Medalist (School Rank 1)",
  ],
};

export default function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<ResumeData>(SAMPLE_CS_STUDENT);
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [isExporting, setIsExporting] = useState(false);
  const resumePreviewRef = useRef<HTMLDivElement>(null);

  // Load from local storage if saved
  useEffect(() => {
    try {
      const saved = localStorage.getItem("st_student_resume");
      if (saved) {
        setResumeData(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save to local storage on change
  const updateData = (newData: ResumeData) => {
    setResumeData(newData);
    try {
      localStorage.setItem("st_student_resume", JSON.stringify(newData));
    } catch {
      // ignore
    }
  };

  const handlePersonalChange = (field: keyof ResumeData["personal"], val: string) => {
    updateData({
      ...resumeData,
      personal: { ...resumeData.personal, [field]: val },
    });
  };

  const loadPreset = (preset: "cs" | "mech" | "school") => {
    if (preset === "cs") updateData(SAMPLE_CS_STUDENT);
    else if (preset === "mech") updateData(SAMPLE_MECHANICAL_STUDENT);
    else updateData(SAMPLE_SCHOOL_STUDENT);
  };

  const exportPDF = async () => {
    if (!resumePreviewRef.current) return;
    setIsExporting(true);

    try {
      const element = resumePreviewRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${resumeData.personal.fullName.replace(/\s+/g, "_")}_Resume.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-rose-600 via-red-600 to-amber-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden no-print">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              ATS-Optimized Student CV & Resume
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Student Resume Builder
            </h1>
            <p className="text-rose-100 text-sm max-w-xl">
              Build high-converting resumes tailored for college internships, campus placements, and school applications with 1-click PDF download.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <button
              type="button"
              onClick={exportPDF}
              disabled={isExporting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg hover:bg-rose-50 transition-colors disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-rose-600" />
              <span>{isExporting ? "Generating PDF..." : "Download Resume PDF"}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs backdrop-blur-md transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preset Toolbar & Template Selector */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
        {/* Sample Profile loader */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
            Load Pre-filled Template:
          </span>
          <button
            type="button"
            onClick={() => loadPreset("cs")}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 transition-colors"
          >
            CS & IT Fresher
          </button>
          <button
            type="button"
            onClick={() => loadPreset("mech")}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 transition-colors"
          >
            Mechanical Student
          </button>
          <button
            type="button"
            onClick={() => loadPreset("school")}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 transition-colors"
          >
            High School Senior
          </button>
        </div>

        {/* Template Style Chooser */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Template Style:</span>
          {(["modern", "classic", "minimal"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => updateData({ ...resumeData, template: t })}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                resumeData.template === t
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout: Editor on Left, Live A4 Resume on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Editor Form Column (Left 6 Cols on Desktop) */}
        <div className="lg:col-span-6 space-y-6 no-print">
          
          {/* Section: Personal Info */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Personal & Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={resumeData.personal.fullName}
                  onChange={(e) => handlePersonalChange("fullName", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={resumeData.personal.email}
                  onChange={(e) => handlePersonalChange("email", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={resumeData.personal.phone}
                  onChange={(e) => handlePersonalChange("phone", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Location (City, Country)</label>
                <input
                  type="text"
                  value={resumeData.personal.location}
                  onChange={(e) => handlePersonalChange("location", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">LinkedIn Profile</label>
                <input
                  type="text"
                  value={resumeData.personal.linkedinUrl || ""}
                  onChange={(e) => handlePersonalChange("linkedinUrl", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  placeholder="https://linkedin.com/in/..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">GitHub / Portfolio URL</label>
                <input
                  type="text"
                  value={resumeData.personal.githubUrl || ""}
                  onChange={(e) => handlePersonalChange("githubUrl", e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  placeholder="https://github.com/..."
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Professional Summary / Objective</label>
              <textarea
                rows={3}
                value={resumeData.personal.summary}
                onChange={(e) => handlePersonalChange("summary", e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm leading-relaxed"
              />
            </div>
          </div>

          {/* Section: Education */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Education & Academics
              </h3>
              <button
                type="button"
                onClick={() => {
                  updateData({
                    ...resumeData,
                    education: [
                      ...resumeData.education,
                      {
                        id: Date.now().toString(),
                        institution: "University / School Name",
                        degree: "Degree / Class",
                        fieldOfStudy: "Branch / Stream",
                        startYear: "2023",
                        endYear: "2027",
                        scoreType: "CGPA",
                        score: "8.5 / 10",
                      },
                    ],
                  });
                }}
                className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Education
              </button>
            </div>

            {resumeData.education.map((edu, idx) => (
              <div key={edu.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">Entry #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => updateData({ ...resumeData, education: resumeData.education.filter(e => e.id !== edu.id) })}
                    disabled={resumeData.education.length <= 1}
                    className="text-slate-400 hover:text-rose-500 disabled:opacity-20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={edu.institution}
                    placeholder="Institution Name"
                    onChange={(e) => {
                      const updated = resumeData.education.map(x => x.id === edu.id ? { ...x, institution: e.target.value } : x);
                      updateData({ ...resumeData, education: updated });
                    }}
                    className="col-span-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={edu.degree}
                    placeholder="Degree / Program"
                    onChange={(e) => {
                      const updated = resumeData.education.map(x => x.id === edu.id ? { ...x, degree: e.target.value } : x);
                      updateData({ ...resumeData, education: updated });
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                  <input
                    type="text"
                    value={edu.score}
                    placeholder="Score (e.g. 8.8 CGPA or 95%)"
                    onChange={(e) => {
                      const updated = resumeData.education.map(x => x.id === edu.id ? { ...x, score: e.target.value } : x);
                      updateData({ ...resumeData, education: updated });
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Section: Technical Skills */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
              3. Technical Skills (Comma separated)
            </h3>

            <div className="space-y-2 text-xs">
              <div>
                <label className="font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                  Programming Languages
                </label>
                <input
                  type="text"
                  value={resumeData.skills.programming.join(", ")}
                  onChange={(e) => updateData({
                    ...resumeData,
                    skills: { ...resumeData.skills, programming: e.target.value.split(",").map(s => s.trim()) }
                  })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                  Frameworks, Libraries & Tools
                </label>
                <input
                  type="text"
                  value={resumeData.skills.frameworksAndTools.join(", ")}
                  onChange={(e) => updateData({
                    ...resumeData,
                    skills: { ...resumeData.skills, frameworksAndTools: e.target.value.split(",").map(s => s.trim()) }
                  })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                  Core Knowledge Areas (e.g. DSA, DBMS, CAD)
                </label>
                <input
                  type="text"
                  value={resumeData.skills.coreConcepts.join(", ")}
                  onChange={(e) => updateData({
                    ...resumeData,
                    skills: { ...resumeData.skills, coreConcepts: e.target.value.split(",").map(s => s.trim()) }
                  })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section: Projects */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                4. Projects & Portfolio Work
              </h3>
              <button
                type="button"
                onClick={() => {
                  updateData({
                    ...resumeData,
                    projects: [
                      ...resumeData.projects,
                      {
                        id: Date.now().toString(),
                        title: "New Project Title",
                        roleOrCategory: "Web / Mobile",
                        technologies: ["Tech 1", "Tech 2"],
                        points: ["Built key feature improving user engagement."],
                      },
                    ],
                  });
                }}
                className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Project
              </button>
            </div>

            {resumeData.projects.map((proj) => (
              <div key={proj.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex justify-between items-center">
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => {
                      const updated = resumeData.projects.map(p => p.id === proj.id ? { ...p, title: e.target.value } : p);
                      updateData({ ...resumeData, projects: updated });
                    }}
                    className="font-bold text-xs bg-transparent border-0 border-b border-transparent focus:border-rose-500 focus:outline-none flex-1 text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => updateData({ ...resumeData, projects: resumeData.projects.filter(p => p.id !== proj.id) })}
                    className="text-slate-400 hover:text-rose-500 ml-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <input
                  type="text"
                  value={proj.technologies.join(", ")}
                  placeholder="Technologies used (comma separated)"
                  onChange={(e) => {
                    const updated = resumeData.projects.map(p => p.id === proj.id ? { ...p, technologies: e.target.value.split(",").map(t => t.trim()) } : p);
                    updateData({ ...resumeData, projects: updated });
                  }}
                  className="w-full px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]"
                />

                <textarea
                  rows={2}
                  value={proj.points.join("\n")}
                  placeholder="Key accomplishments (1 per line)"
                  onChange={(e) => {
                    const updated = resumeData.projects.map(p => p.id === proj.id ? { ...p, points: e.target.value.split("\n") } : p);
                    updateData({ ...resumeData, projects: updated });
                  }}
                  className="w-full px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] leading-relaxed"
                />
              </div>
            ))}
          </div>

        </div>

        {/* Live A4 Resume Preview Column (Right 6 Cols) */}
        <div className="lg:col-span-6">
          <div className="sticky top-24 space-y-3">
            <div className="flex items-center justify-between no-print px-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-rose-500" />
                Live ATS Resume Preview (A4 Standard)
              </span>
              <span className="text-[11px] text-slate-500 font-medium">Autosaved locally</span>
            </div>

            {/* A4 Document Container */}
            <div className="bg-slate-200 dark:bg-slate-800 p-2 sm:p-4 rounded-3xl overflow-x-auto shadow-inner">
              <div
                ref={resumePreviewRef}
                className="w-[210mm] min-h-[297mm] mx-auto bg-white text-slate-900 p-8 sm:p-10 shadow-2xl rounded-sm print-container"
                style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
              >
                {/* Header: Personal Info */}
                <div className={`border-b pb-4 mb-5 ${resumeData.template === "modern" ? "border-indigo-600" : "border-slate-300"}`}>
                  <h1 className="text-2xl font-black tracking-tight uppercase text-slate-900">
                    {resumeData.personal.fullName}
                  </h1>

                  {/* Contact Badges */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 mt-2 font-medium">
                    {resumeData.personal.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3 text-slate-500" /> {resumeData.personal.email}
                      </span>
                    )}
                    {resumeData.personal.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-500" /> {resumeData.personal.phone}
                      </span>
                    )}
                    {resumeData.personal.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" /> {resumeData.personal.location}
                      </span>
                    )}
                    {resumeData.personal.linkedinUrl && (
                      <span className="flex items-center gap-1">
                        <Link2 className="w-3 h-3 text-slate-500" /> LinkedIn
                      </span>
                    )}
                    {resumeData.personal.githubUrl && (
                      <span className="flex items-center gap-1">
                        <ExternalLink className="w-3 h-3 text-slate-500" /> GitHub
                      </span>
                    )}
                  </div>

                  {resumeData.personal.summary && (
                    <p className="text-[11px] text-slate-700 leading-relaxed mt-3">
                      {resumeData.personal.summary}
                    </p>
                  )}
                </div>

                {/* Section: Education */}
                <div className="mb-4">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
                    Education
                  </h2>
                  <div className="space-y-2">
                    {resumeData.education.map((edu) => (
                      <div key={edu.id} className="text-[11px]">
                        <div className="flex justify-between font-bold text-slate-900">
                          <span>{edu.institution}</span>
                          <span className="text-slate-500">{edu.startYear} – {edu.endYear}</span>
                        </div>
                        <div className="flex justify-between text-slate-700">
                          <span>{edu.degree}</span>
                          <span className="font-semibold text-slate-900">{edu.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section: Skills */}
                <div className="mb-4">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
                    Technical Skills
                  </h2>
                  <div className="text-[11px] space-y-1">
                    {resumeData.skills.programming.length > 0 && (
                      <div>
                        <strong className="text-slate-900 font-bold">Languages: </strong>
                        <span className="text-slate-700">{resumeData.skills.programming.join(", ")}</span>
                      </div>
                    )}
                    {resumeData.skills.frameworksAndTools.length > 0 && (
                      <div>
                        <strong className="text-slate-900 font-bold">Frameworks & Tools: </strong>
                        <span className="text-slate-700">{resumeData.skills.frameworksAndTools.join(", ")}</span>
                      </div>
                    )}
                    {resumeData.skills.coreConcepts.length > 0 && (
                      <div>
                        <strong className="text-slate-900 font-bold">Core Concepts: </strong>
                        <span className="text-slate-700">{resumeData.skills.coreConcepts.join(", ")}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Section: Projects */}
                {resumeData.projects.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
                      Academic & Engineering Projects
                    </h2>
                    <div className="space-y-3">
                      {resumeData.projects.map((proj) => (
                        <div key={proj.id} className="text-[11px]">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>
                              {proj.title}
                              <span className="text-slate-500 font-normal ml-2">
                                | {proj.technologies.join(", ")}
                              </span>
                            </span>
                          </div>
                          <ul className="list-disc list-outside pl-4 text-slate-700 mt-1 space-y-0.5">
                            {proj.points.filter(p => p.trim()).map((pt, pIdx) => (
                              <li key={pIdx}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section: Experience / Internships */}
                {resumeData.experience.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
                      Experience & Internships
                    </h2>
                    <div className="space-y-2.5">
                      {resumeData.experience.map((exp) => (
                        <div key={exp.id} className="text-[11px]">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{exp.role} – <span className="font-semibold text-slate-700">{exp.company}</span></span>
                            <span className="text-slate-500">{exp.startDate} – {exp.endDate}</span>
                          </div>
                          <ul className="list-disc list-outside pl-4 text-slate-700 mt-1 space-y-0.5">
                            {exp.points.map((pt, pIdx) => (
                              <li key={pIdx}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section: Certifications & Honors */}
                {resumeData.achievements.length > 0 && (
                  <div>
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1 mb-2">
                      Honors & Key Achievements
                    </h2>
                    <ul className="list-disc list-outside pl-4 text-[11px] text-slate-700 space-y-0.5">
                      {resumeData.achievements.map((ach, aIdx) => (
                        <li key={aIdx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
