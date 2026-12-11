"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  GraduationCap, 
  Search, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  ChevronDown, 
  Calculator, 
  Percent, 
  CalendarCheck, 
  Target, 
  Clock, 
  Cpu, 
  FileText,
  Sparkles,
  BookOpen
} from "lucide-react";
import { TOOLS_LIST } from "@/lib/constants";
import CommandPalette from "./CommandPalette";

export default function Navbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("st_theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("st_theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("st_theme", "dark");
      setIsDark(true);
    }
  };

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getToolIcon = (id: string) => {
    switch (id) {
      case "cgpa-calculator": return <GraduationCap className="w-4 h-4 text-blue-500" />;
      case "sgpa-calculator": return <Calculator className="w-4 h-4 text-indigo-500" />;
      case "percentage-calculator": return <Percent className="w-4 h-4 text-pink-500" />;
      case "attendance-calculator": return <CalendarCheck className="w-4 h-4 text-emerald-500" />;
      case "marks-calculator": return <Target className="w-4 h-4 text-amber-500" />;
      case "study-timetable": return <Clock className="w-4 h-4 text-sky-500" />;
      case "unit-converter": return <Cpu className="w-4 h-4 text-cyan-500" />;
      case "resume-builder": return <FileText className="w-4 h-4 text-rose-500" />;
      default: return <Sparkles className="w-4 h-4 text-indigo-500" />;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo & Brand */}
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                    StudentTools
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                      .in
                    </span>
                  </span>
                  <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 -mt-1 hidden sm:block">
                    Free Academic & Career Suite
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                href="/"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === "/"
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50"
                    : "text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                Home
              </Link>

              {/* Tools Dropdown Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
                  onBlur={() => setTimeout(() => setToolsDropdownOpen(false), 200)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <span>All Tools</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${toolsDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {toolsDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Academic Calculators
                    </div>
                    {TOOLS_LIST.slice(0, 5).map((tool) => (
                      <Link
                        key={tool.id}
                        href={tool.path}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        onClick={() => setToolsDropdownOpen(false)}
                      >
                        <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                          {getToolIcon(tool.id)}
                        </span>
                        <div className="flex-1">
                          <div>{tool.name}</div>
                        </div>
                      </Link>
                    ))}

                    <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                    <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Planning & Career
                    </div>
                    {TOOLS_LIST.slice(5).map((tool) => (
                      <Link
                        key={tool.id}
                        href={tool.path}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        onClick={() => setToolsDropdownOpen(false)}
                      >
                        <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                          {getToolIcon(tool.id)}
                        </span>
                        <div className="flex-1">
                          <div>{tool.name}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/university-scales"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === "/university-scales"
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50"
                    : "text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <BookOpen className="w-4 h-4 text-amber-500" />
                <span>Grading Scales</span>
              </Link>
            </nav>

            {/* Right side controls: Search trigger & Dark/Light mode */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:border-indigo-400 text-sm transition-all"
                title="Search tools (Ctrl+K)"
              >
                <Search className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">Search...</span>
                <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-sm text-slate-500">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
              </button>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200"
                aria-label="Open navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 dark:text-slate-100 hover:bg-indigo-50 dark:hover:bg-slate-800"
            >
              Home
            </Link>
            <Link
              href="/university-scales"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-800 dark:text-slate-100 hover:bg-indigo-50 dark:hover:bg-slate-800"
            >
              University Grading Scales
            </Link>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                All 8 Student Tools
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {TOOLS_LIST.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800"
                  >
                    <span>{getToolIcon(tool.id)}</span>
                    <span>{tool.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Quick Search Palette (Ctrl+K) */}
      <CommandPalette isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
