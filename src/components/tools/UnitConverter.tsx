"use client";

import React, { useState } from "react";
import { 
  Cpu, 
  Sparkles, 
  ArrowRightLeft, 
  Copy, 
  Check, 
  HelpCircle, 
  BookOpen,
  Zap,
  Gauge,
  Flame,
  Binary,
  Compass
} from "lucide-react";
import { UnitCategory } from "@/types";
import { UNIT_CATEGORIES } from "@/lib/calculatorUtils";

export default function UnitConverter() {
  const [selectedCategory, setSelectedCategory] = useState<UnitCategory>("pressure");
  const [inputValue, setInputValue] = useState<number>(1);
  const [fromUnitId, setFromUnitId] = useState<string>("bar");
  const [toUnitId, setToUnitId] = useState<string>("psi");
  const [copied, setCopied] = useState(false);

  const categoryData = UNIT_CATEGORIES[selectedCategory];
  const unitsMap = categoryData.units;

  // Ensure selected units exist in current category
  const availableUnitKeys = Object.keys(unitsMap);
  const safeFromKey = unitsMap[fromUnitId] ? fromUnitId : availableUnitKeys[0];
  const safeToKey = unitsMap[toUnitId] ? toUnitId : availableUnitKeys[1] || availableUnitKeys[0];

  const fromUnit = unitsMap[safeFromKey];
  const toUnit = unitsMap[safeToKey];

  // Convert: fromUnit -> base -> toUnit
  const baseValue = fromUnit.toBase(inputValue);
  const convertedValue = toUnit.fromBase(baseValue);

  // Format nicely (scientific if very small or large)
  const formatOutput = (val: number) => {
    if (Math.abs(val) > 0 && (Math.abs(val) < 0.0001 || Math.abs(val) >= 1e7)) {
      return val.toExponential(4);
    }
    return Number(val.toFixed(5));
  };

  const handleCategorySwitch = (cat: UnitCategory) => {
    setSelectedCategory(cat);
    const keys = Object.keys(UNIT_CATEGORIES[cat].units);
    setFromUnitId(keys[0]);
    setToUnitId(keys[1] || keys[0]);
  };

  const swapUnits = () => {
    setFromUnitId(safeToKey);
    setToUnitId(safeFromKey);
  };

  const copyResult = () => {
    const text = `${inputValue} ${fromUnit.symbol} = ${formatOutput(convertedValue)} ${toUnit.symbol} (${categoryData.title} conversion - StudentTools.in)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryIcon = (cat: UnitCategory) => {
    switch (cat) {
      case "pressure": return <Gauge className="w-4 h-4" />;
      case "force": return <Compass className="w-4 h-4" />;
      case "energy": return <Flame className="w-4 h-4" />;
      case "power": return <Zap className="w-4 h-4" />;
      case "mechanics": return <Compass className="w-4 h-4" />;
      case "temperature": return <Flame className="w-4 h-4" />;
      case "electrical": return <Zap className="w-4 h-4" />;
      case "data": return <Binary className="w-4 h-4" />;
      default: return <Cpu className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Engineering & STEM Suite
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Engineering Unit Converter
            </h1>
            <p className="text-cyan-100 text-sm max-w-xl">
              Precision unit conversions for Thermodynamics, Mechanics, Electrical circuits, Fluid Pressure, and Computer Science with exam-ready calculation steps.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center min-w-[220px]">
            <div className="text-xs uppercase tracking-wider text-cyan-200 font-semibold mb-1">
              Converted Output
            </div>
            <div className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-baseline justify-center gap-1.5">
              {formatOutput(convertedValue)}
              <span className="text-sm font-bold text-cyan-200">{toUnit.symbol}</span>
            </div>
            <div className="mt-1 text-xs text-cyan-200">
              {inputValue} {fromUnit.symbol} = {formatOutput(convertedValue)} {toUnit.symbol}
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Discipline Pills */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-2 overflow-x-auto pb-1">
        {(Object.keys(UNIT_CATEGORIES) as UnitCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategorySwitch(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
              selectedCategory === cat
                ? "bg-cyan-600 text-white shadow-md shadow-cyan-500/20"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            {getCategoryIcon(cat)}
            <span>{UNIT_CATEGORIES[cat].title}</span>
          </button>
        ))}
      </div>

      {/* Main Converter Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Converter Inputs on Left */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <span>{categoryData.title}</span>
            </h3>

            <button
              type="button"
              onClick={copyResult}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 text-xs font-semibold"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy Value"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 items-center gap-4">
            {/* From Input */}
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                From Unit
              </label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xl font-black text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <select
                value={safeFromKey}
                onChange={(e) => setFromUnitId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {Object.values(unitsMap).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="sm:col-span-1 flex justify-center pt-4 sm:pt-0">
              <button
                type="button"
                onClick={swapUnits}
                className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 transition-colors border border-cyan-200 dark:border-cyan-800"
                title="Swap Units"
              >
                <ArrowRightLeft className="w-5 h-5" />
              </button>
            </div>

            {/* To Output */}
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                To Unit
              </label>
              <div className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 text-xl font-black text-cyan-600 dark:text-cyan-400 overflow-x-auto">
                {formatOutput(convertedValue)}
              </div>
              <select
                value={safeToKey}
                onChange={(e) => setToUnitId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-100"
              >
                {Object.values(unitsMap).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick presets for common engineering conversions */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              Quick Reference Values
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {[1, 5, 10, 50, 100, 1000].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setInputValue(num)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:bg-cyan-50 dark:hover:bg-cyan-950 hover:text-cyan-600"
                >
                  {num} {fromUnit.symbol}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step-by-Step Mathematical Working on Right */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-500" />
              <h4 className="font-bold text-slate-900 dark:text-white text-base">
                Step-by-Step Exam Working
              </h4>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                <strong>1. Convert to SI Standard Base Unit ({categoryData.baseUnit}):</strong>
                <br />
                <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[11px] block mt-1">
                  {inputValue} {fromUnit.symbol} = {formatOutput(baseValue)} {categoryData.baseUnit}
                </span>
              </p>

              <p>
                <strong>2. Convert to Target Unit ({toUnit.symbol}):</strong>
                <br />
                <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[11px] block mt-1">
                  {formatOutput(baseValue)} {categoryData.baseUnit} = {formatOutput(convertedValue)} {toUnit.symbol}
                </span>
              </p>

              <div className="p-3 rounded-2xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/60 text-cyan-950 dark:text-cyan-200">
                <span className="font-bold block mb-0.5">Final Equality:</span>
                <code>1 {fromUnit.symbol} = {formatOutput(toUnit.fromBase(fromUnit.toBase(1)))} {toUnit.symbol}</code>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
