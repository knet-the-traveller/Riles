"use client";

import { useState } from "react";
import {
  UserRound,
  Edit2,
  MapPin,
  Clock,
  Moon,
  BookOpen,
  Save,
  X,
  CheckCircle2,
  Train,
  Sunrise,
  Sunset,
  School,
  Sparkles,
  Info,
  Sliders,
  ShieldAlert,
} from "lucide-react";
import { TransitLogo } from "@/components/ui/TransitLogo";

export default function ProfilePage() {
  // --- Profile state ---
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Availability View Toggle state
  const [viewMode, setViewMode] = useState<"today" | "weekly">("today");

  // Student Info
  const [studentInfo, setStudentInfo] = useState({
    name: "Handy Manny",
    status: "2nd Year BSIT",
    institution: "Polytechnic University of the Philippines",
  });

  // Commute Details
  const [commute, setCommute] = useState({
    morningStart: "5:00 AM",
    morningDuration: "3 Hours",
    morningRoute: "Jeepney to LRT-2 Recto → LRT-2 Pureza → Walk to PUP Manila",
    morningType: "LRT/Jeepney",
    pauwiStart: "5:00 PM",
    pauwiDuration: "3 Hours",
    pauwiRoute: "PUP Manila → LRT-2 Pureza → LRT-2 Recto → Jeepney/Tricycle Home",
    pauwiType: "LRT/Jeepney/Tricycle",
  });

  // Class & Study Blocks
  const [schedule, setSchedule] = useState({
    name: "BSIT 2-3 Full Day Lectures",
    hours: "7:30 AM - 4:30 PM (M/W/F)",
    location: "PUP Main Campus, CEA Building",
  });

  // Sleep details
  const [sleep, setSleep] = useState({
    window: "11:00 PM - 5:00 AM",
    duration: "6 Hours",
  });

  // --- Temporary form state during editing ---
  const [tempStudentInfo, setTempStudentInfo] = useState({ ...studentInfo });
  const [tempCommute, setTempCommute] = useState({ ...commute });
  const [tempSchedule, setTempSchedule] = useState({ ...schedule });
  const [tempSleep, setTempSleep] = useState({ ...sleep });

  const handleEditClick = () => {
    setTempStudentInfo({ ...studentInfo });
    setTempCommute({ ...commute });
    setTempSchedule({ ...schedule });
    setTempSleep({ ...sleep });
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setStudentInfo({ ...tempStudentInfo });
    setCommute({ ...tempCommute });
    setSchedule({ ...tempSchedule });
    setSleep({ ...tempSleep });
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-white p-4 shadow-xl animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="font-bold text-gray-800">Preferences Saved</p>
            <p className="text-xs text-gray-500">Iskomyuter tracks updated successfully, Isko!</p>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            className="ml-4 rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-riles-maroon sm:text-3xl">
            Iskomyuter Profile
          </h1>
          <p className="text-xs font-semibold text-riles-gold uppercase tracking-wider sm:text-sm">
            Operational Constraints & Commute Preferences
          </p>
        </div>

        <button
          type="button"
          onClick={handleEditClick}
          className="group flex items-center gap-2 rounded-xl border-2 border-riles-gold bg-riles-maroon px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:bg-riles-maroon-dark hover:border-riles-gold-light hover:shadow-md transform active:scale-95"
        >
          <Edit2 className="h-4 w-4 text-riles-gold-light transition-transform duration-300 group-hover:rotate-12" />
          Edit Preferences
        </button>
      </div>

      {/* 1. PROFILE HEADER HERO SECTION */}
      <section className="overflow-hidden rounded-2xl border-2 border-riles-gold/50 bg-white shadow-sm relative">
        {/* Banner Pattern Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-riles-maroon via-[#640c0e] to-riles-maroon-dark opacity-100" />
        
        {/* Overlay Graphic Accent */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-riles-gold/10 blur-2xl" />
        <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-riles-gold-light/10 blur-xl" />

        {/* Hero Content Grid */}
        <div className="relative flex flex-col items-center gap-6 px-6 py-8 sm:flex-row sm:items-center sm:gap-8 sm:px-8 sm:py-10">
          {/* Avatar Container */}
          <div className="relative shrink-0">
            <div className="absolute -inset-1 animate-pulse rounded-full bg-gradient-to-tr from-riles-gold to-riles-gold-light opacity-30 blur" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-riles-gold bg-gradient-to-tr from-riles-maroon-dark to-riles-maroon text-4xl font-black tracking-tight text-riles-gold-light shadow-lg transition-transform duration-300 hover:scale-105">
              HM
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-riles-gold bg-white shadow-md text-riles-maroon">
              <Sparkles className="h-4 w-4 text-riles-gold" />
            </div>
          </div>

          {/* Student Info Metadata */}
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-riles-gold/30 bg-riles-gold-light/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-riles-gold-light">
              <span className="h-1.5 w-1.5 rounded-full bg-riles-gold-light animate-ping" />
              Active Commuter Pass
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              {studentInfo.name}
            </h2>
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 sm:gap-3 text-white/95">
              <span className="rounded-md bg-riles-maroon-dark/60 border border-riles-gold/30 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-riles-gold-light">
                {studentInfo.status}
              </span>
              <span className="text-white/50 hidden sm:inline">•</span>
              <span className="flex items-center gap-1 text-xs sm:text-sm font-semibold text-white/90">
                <School className="h-4 w-4 text-riles-gold" />
                {studentInfo.institution}
              </span>
            </div>
          </div>

          {/* Side Ticket Stub Effect */}
          <div className="hidden md:flex flex-col items-center justify-center border-l border-white/20 pl-8 text-center text-white space-y-1">
            <div className="flex items-center gap-1.5">
              <TransitLogo className="h-8 w-8" />
              <span className="text-lg font-black tracking-wider text-riles-gold-light">RILES</span>
            </div>
            <p className="text-[10px] uppercase font-bold tracking-widest text-white/60">Iskomyuter Id</p>
            <p className="font-mono text-xs text-riles-gold-light">#PUP-BSIT-2026</p>
          </div>
        </div>
      </section>

      {/* 2. COMMUTE & AVAILABILITY MATRIX (THE ISKOMYUTER TRACK LAYOUT) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* COLUMN 1: "The Pasada Log" (Commute Information) */}
        <section className="flex flex-col rounded-2xl border-2 border-riles-gold/30 bg-white p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-150 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-riles-maroon/5 text-riles-maroon">
                <Train className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-riles-maroon">The Pasada Log</h3>
                <p className="text-xs text-gray-500">Transit routes and commute schedules</p>
              </div>
            </div>
            <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-amber-700">
              6h Daily Transit
            </span>
          </div>

          <div className="space-y-4">
            {/* Morning Commute Card */}
            <div className="group relative overflow-hidden rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 transition-all duration-300 hover:border-riles-gold/50 hover:shadow-inner">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-4 -translate-y-4 rounded-full bg-amber-500/5 group-hover:scale-110 transition duration-300" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sunrise className="h-4 w-4 text-amber-500" />
                  <span className="text-xs font-black uppercase tracking-wider text-amber-600">Morning Run</span>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                  <Clock className="h-3 w-3" />
                  {commute.morningDuration}
                </div>
              </div>

              <div className="mt-2.5">
                <p className="text-base font-extrabold text-riles-maroon">
                  {commute.morningStart} Departure
                </p>
                <p className="mt-1.5 flex items-start gap-1.5 text-xs text-gray-600">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-riles-gold" />
                  <span className="font-semibold text-gray-700 leading-snug">
                    {commute.morningRoute}
                  </span>
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-riles-gold/10 pt-2.5 text-[10px]">
                <span className="font-bold text-gray-400">VIA: <span className="text-riles-maroon uppercase font-extrabold">{commute.morningType}</span></span>
                <span className="rounded bg-rose-50 border border-rose-200 px-1.5 py-0.5 font-extrabold uppercase text-rose-600">
                  Peak Hour Rush
                </span>
              </div>
            </div>

            {/* Pauwi (Evening) Commute Card */}
            <div className="group relative overflow-hidden rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 transition-all duration-300 hover:border-riles-gold/50 hover:shadow-inner">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-4 -translate-y-4 rounded-full bg-riles-maroon/5 group-hover:scale-110 transition duration-300" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sunset className="h-4 w-4 text-riles-gold" />
                  <span className="text-xs font-black uppercase tracking-wider text-riles-gold">Heavy Traffic Pauwi</span>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-riles-maroon/10 px-2 py-0.5 text-[10px] font-bold text-riles-maroon">
                  <Clock className="h-3 w-3" />
                  {commute.pauwiDuration}
                </div>
              </div>

              <div className="mt-2.5">
                <p className="text-base font-extrabold text-riles-maroon">
                  {commute.pauwiStart} Return Track
                </p>
                <p className="mt-1.5 flex items-start gap-1.5 text-xs text-gray-600">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-riles-gold" />
                  <span className="font-semibold text-gray-700 leading-snug">
                    {commute.pauwiRoute}
                  </span>
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-riles-gold/10 pt-2.5 text-[10px]">
                <span className="font-bold text-gray-400">VIA: <span className="text-riles-maroon uppercase font-extrabold">{commute.pauwiType}</span></span>
                <span className="rounded bg-red-100 border border-red-200 px-1.5 py-0.5 font-extrabold uppercase text-red-700 flex items-center gap-0.5">
                  <ShieldAlert className="h-3 w-3" />
                  Gridlock Warning
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* COLUMN 2: "Class & Study Blocks" */}
        <section className="flex flex-col rounded-2xl border-2 border-riles-gold/30 bg-white p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-150 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-riles-gold/10 text-riles-maroon">
                <BookOpen className="h-5 w-5 text-riles-maroon" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-riles-maroon">Class & Study Blocks</h3>
                <p className="text-xs text-gray-500">University schedules & vital recharge blocks</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-700">
              15 Hours Activity
            </span>
          </div>

          <div className="space-y-4">
            {/* Academic Class Block */}
            <div className="group relative overflow-hidden rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 transition-all duration-300 hover:border-riles-gold/50 hover:shadow-inner">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-riles-maroon">BSIT Academic Schedule</span>
                  <h4 className="text-base font-extrabold text-riles-maroon mt-1 leading-snug">
                    {schedule.name}
                  </h4>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-riles-gold/15 text-riles-maroon">
                  <School className="h-4.5 w-4.5" />
                </div>
              </div>

              <div className="mt-3 space-y-1.5 text-xs text-gray-600">
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-riles-gold shrink-0" />
                  <span className="font-semibold text-gray-800">{schedule.hours}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-riles-gold shrink-0" />
                  <span className="font-semibold text-gray-800">{schedule.location}</span>
                </p>
              </div>

              {/* Class list micro cards */}
              <div className="mt-4 border-t border-riles-gold/10 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Engaged Enrolled Subjects</p>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 rounded-lg border border-riles-gold/25 bg-white px-2 py-1 shadow-2xs">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-riles-gold text-[8px] font-black uppercase text-riles-maroon">IM</span>
                    <span className="text-[10px] font-semibold text-gray-700">Information Management</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg border border-riles-gold/25 bg-white px-2 py-1 shadow-2xs">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-riles-gold text-[8px] font-black uppercase text-riles-maroon">HCI</span>
                    <span className="text-[10px] font-semibold text-gray-700">Human Computer Interaction</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg border border-riles-gold/25 bg-white px-2 py-1 shadow-2xs">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-riles-gold text-[8px] font-black uppercase text-riles-maroon">PF4</span>
                    <span className="text-[10px] font-semibold text-gray-700">PATHFIT 4</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Forced Sleep Window */}
            <div className="group relative overflow-hidden rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 border-l-4 border-l-riles-maroon transition-all duration-300 hover:border-riles-gold/50 hover:shadow-inner">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-4 -translate-y-4 rounded-full bg-indigo-500/5 group-hover:scale-110 transition duration-300" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Moon className="h-4 w-4 text-indigo-500" />
                  <span className="text-xs font-black uppercase tracking-wider text-indigo-600">Recharge Constraint</span>
                </div>
                <span className="rounded bg-indigo-50 border border-indigo-150 px-2 py-0.5 text-[10px] font-extrabold uppercase text-indigo-700">
                  Critical Lock
                </span>
              </div>

              <div className="mt-2.5">
                <p className="text-base font-extrabold text-riles-maroon">
                  Forced Sleep Window
                </p>
                <p className="text-xs font-bold text-gray-800 mt-1 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-riles-gold" />
                  {sleep.window} ({sleep.duration})
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-gray-500">
                  Locked by the Strategy Engine. Strict recovery is vital to sustain academic standing and survive PUP commute stress.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 3. AVAILABILITY SCHEDULE (🟢 TIME TRACK OVERVIEW) */}
      <section className="rounded-2xl border-2 border-riles-gold/30 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-150 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
              <Clock className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-250 px-2.5 py-0.5 text-[9px] font-black text-emerald-700 uppercase tracking-widest mb-0.5">
                🟢 Time Track Overview
              </div>
              <h3 className="text-lg font-bold text-riles-maroon">Availability Schedule</h3>
              <p className="text-xs text-gray-500">Calculated free slots and operational study windows</p>
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="flex items-center rounded-xl bg-gray-100 p-1 gap-1 w-fit self-start sm:self-center">
            <button
              type="button"
              onClick={() => setViewMode("today")}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "today"
                  ? "bg-white text-riles-maroon shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Today&apos;s Pasada
            </button>
            <button
              type="button"
              onClick={() => setViewMode("weekly")}
              className={`rounded-lg px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === "weekly"
                  ? "bg-white text-riles-maroon shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Weekly Grid
            </button>
          </div>
        </div>

        {viewMode === "today" ? (
          /* Today's Gaps (Tuesday, May 26, 2026) */
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Mid-Day Class Gap */}
            <div className="group relative overflow-hidden rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-4 -translate-y-4 rounded-full bg-riles-maroon/5 group-hover:scale-110 transition duration-300" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🚂</span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-riles-maroon">Free Window</span>
                </div>
                <div className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[9px] font-black text-emerald-700 uppercase">
                  1.5 Hours
                </div>
              </div>
              <div className="mt-3">
                <p className="text-sm font-black text-riles-maroon">Mid-Day Class Gap</p>
                <p className="text-xs font-extrabold text-gray-800 mt-0.5">12:00 PM - 1:30 PM</p>
                <p className="mt-2 text-[11px] leading-relaxed text-gray-600 font-medium">
                  Perfect slot for a quick SQL Normalization review module at the CEA building.
                </p>
              </div>
            </div>

            {/* LRT Transit Window */}
            <div className="group relative overflow-hidden rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-4 -translate-y-4 rounded-full bg-amber-500/5 group-hover:scale-110 transition duration-300" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🚌</span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-600">Productive Commute</span>
                </div>
                <div className="rounded bg-amber-50 border border-amber-200 px-2 py-0.5 text-[9px] font-black text-amber-700 uppercase">
                  1.5 Hours
                </div>
              </div>
              <div className="mt-3">
                <p className="text-sm font-black text-riles-maroon">LRT Transit Window</p>
                <p className="text-xs font-extrabold text-gray-800 mt-0.5">5:00 PM - 6:30 PM</p>
                <p className="mt-2 text-[11px] leading-relaxed text-gray-600 font-medium">
                  Heavy Traffic Pauwi rail lines. Recommended for low-energy audio reviews or task line viewing.
                </p>
              </div>
            </div>

            {/* Evening Study Window */}
            <div className="group relative overflow-hidden rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <div className="absolute right-0 top-0 h-16 w-16 translate-x-4 -translate-y-4 rounded-full bg-indigo-500/5 group-hover:scale-110 transition duration-300" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏠</span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600">Deep Focus</span>
                </div>
                <div className="rounded bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-[9px] font-black text-indigo-700 uppercase">
                  2.5 Hours
                </div>
              </div>
              <div className="mt-3">
                <p className="text-sm font-black text-riles-maroon">Evening Study Window</p>
                <p className="text-xs font-extrabold text-gray-800 mt-0.5">7:30 PM - 10:00 PM</p>
                <p className="mt-2 text-[11px] leading-relaxed text-gray-600 font-medium">
                  Optimal focus runway before the Forced Sleep Window constraint lock hits.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Weekly Grid format (Mon-Fri) */
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-5 animate-in fade-in duration-300">
            {/* Mon */}
            <div className="rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 text-center space-y-3 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <p className="text-xs font-black uppercase tracking-wider text-riles-maroon">Monday</p>
              <div className="text-[10px] font-bold py-1 px-2.5 rounded-lg bg-indigo-50 border border-indigo-150 text-indigo-700">
                2.5h Evening Focus
              </div>
              <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Classes all day, study after home arrival</p>
            </div>

            {/* Tue */}
            <div className="rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 text-center space-y-2 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <p className="text-xs font-black uppercase tracking-wider text-riles-maroon">Tuesday</p>
              <div className="text-[9px] font-bold py-0.5 px-2 rounded-md bg-emerald-50 border border-emerald-150 text-emerald-700">
                1.5h Mid-Day Gap
              </div>
              <div className="text-[9px] font-bold py-0.5 px-2 rounded-md bg-amber-50 border border-amber-150 text-amber-700">
                1.5h LRT Commute
              </div>
              <div className="text-[9px] font-bold py-0.5 px-2 rounded-md bg-indigo-50 border border-indigo-150 text-indigo-700">
                2.5h Deep Focus
              </div>
            </div>

            {/* Wed */}
            <div className="rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 text-center space-y-3 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <p className="text-xs font-black uppercase tracking-wider text-riles-maroon">Wednesday</p>
              <div className="text-[10px] font-bold py-1 px-2.5 rounded-lg bg-indigo-50 border border-indigo-150 text-indigo-700">
                2.5h Evening Focus
              </div>
              <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Full BSIT class load, standard sleep lock</p>
            </div>

            {/* Thu */}
            <div className="rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 text-center space-y-2 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <p className="text-xs font-black uppercase tracking-wider text-riles-maroon">Thursday</p>
              <div className="text-[9px] font-bold py-0.5 px-2 rounded-md bg-emerald-50 border border-emerald-150 text-emerald-700">
                1.5h Mid-Day Gap
              </div>
              <div className="text-[9px] font-bold py-0.5 px-2 rounded-md bg-amber-50 border border-amber-150 text-amber-700">
                1.5h LRT Commute
              </div>
              <div className="text-[9px] font-bold py-0.5 px-2 rounded-md bg-indigo-50 border border-indigo-150 text-indigo-700">
                2.5h Deep Focus
              </div>
            </div>

            {/* Fri */}
            <div className="rounded-xl border border-riles-gold/20 bg-[#FDFBF7] p-4 text-center space-y-3 transition-all duration-300 hover:border-[#7B1113] hover:shadow-md cursor-pointer">
              <p className="text-xs font-black uppercase tracking-wider text-riles-maroon">Friday</p>
              <div className="text-[10px] font-bold py-1 px-2.5 rounded-lg bg-indigo-50 border border-indigo-150 text-indigo-700">
                2.5h Evening Focus
              </div>
              <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Weekend prep window before forced recovery</p>
            </div>
          </div>
        )}
      </section>

      {/* 4. EDIT PREFERENCES MODAL OVERLAY */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-riles-gold bg-[#FDFBF7] shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-riles-maroon to-riles-maroon-dark px-6 py-4 flex items-center justify-between text-white border-b-2 border-riles-gold">
              <div className="flex items-center gap-2">
                <Sliders className="h-5 w-5 text-riles-gold-light" />
                <h3 className="text-lg font-black tracking-wide uppercase">Edit Commute & Study Preferences</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="rounded-lg p-1.5 hover:bg-white/10 text-white/80 hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              
              {/* Section 1: Academic Student Information */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
                  <UserRound className="h-4 w-4" /> 1. Academic Credentials
                </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-xs font-extrabold text-gray-700 uppercase">Student Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={tempStudentInfo.name}
                      onChange={(e) => setTempStudentInfo({ ...tempStudentInfo, name: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-800 shadow-2xs focus:border-riles-maroon focus:outline-hidden focus:ring-2 focus:ring-riles-maroon/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="status" className="text-xs font-extrabold text-gray-700 uppercase">Academic Status</label>
                    <input
                      id="status"
                      type="text"
                      required
                      value={tempStudentInfo.status}
                      onChange={(e) => setTempStudentInfo({ ...tempStudentInfo, status: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-800 shadow-2xs focus:border-riles-maroon focus:outline-hidden focus:ring-2 focus:ring-riles-maroon/20"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label htmlFor="institution" className="text-xs font-extrabold text-gray-700 uppercase">University / Institution</label>
                    <input
                      id="institution"
                      type="text"
                      required
                      value={tempStudentInfo.institution}
                      onChange={(e) => setTempStudentInfo({ ...tempStudentInfo, institution: e.target.value })}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-800 shadow-2xs focus:border-riles-maroon focus:outline-hidden focus:ring-2 focus:ring-riles-maroon/20"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Commute Track Preferences */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
                  <Train className="h-4 w-4" /> 2. Commute constraints (Pasada Details)
                </h4>
                
                {/* Morning */}
                <div className="rounded-xl border border-riles-gold/15 bg-white p-4 space-y-3">
                  <p className="text-xs font-black uppercase text-amber-600 flex items-center gap-1">
                    <Sunrise className="h-3.5 w-3.5" /> Morning Commute (Papunta)
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="space-y-1">
                      <label htmlFor="morningStart" className="text-[10px] font-extrabold text-gray-600 uppercase">Departure Time</label>
                      <input
                        id="morningStart"
                        type="text"
                        required
                        value={tempCommute.morningStart}
                        onChange={(e) => setTempCommute({ ...tempCommute, morningStart: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="morningDuration" className="text-[10px] font-extrabold text-gray-600 uppercase">Duration</label>
                      <input
                        id="morningDuration"
                        type="text"
                        required
                        value={tempCommute.morningDuration}
                        onChange={(e) => setTempCommute({ ...tempCommute, morningDuration: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="morningType" className="text-[10px] font-extrabold text-gray-600 uppercase">Transit Mode</label>
                      <input
                        id="morningType"
                        type="text"
                        required
                        value={tempCommute.morningType}
                        onChange={(e) => setTempCommute({ ...tempCommute, morningType: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-3">
                      <label htmlFor="morningRoute" className="text-[10px] font-extrabold text-gray-600 uppercase">Transit Steps / Route Log</label>
                      <textarea
                        id="morningRoute"
                        required
                        rows={2}
                        value={tempCommute.morningRoute}
                        onChange={(e) => setTempCommute({ ...tempCommute, morningRoute: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Evening */}
                <div className="rounded-xl border border-riles-gold/15 bg-white p-4 space-y-3">
                  <p className="text-xs font-black uppercase text-riles-maroon flex items-center gap-1">
                    <Sunset className="h-3.5 w-3.5" /> Return Commute (Pauwi)
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="space-y-1">
                      <label htmlFor="pauwiStart" className="text-[10px] font-extrabold text-gray-600 uppercase">Departure Time</label>
                      <input
                        id="pauwiStart"
                        type="text"
                        required
                        value={tempCommute.pauwiStart}
                        onChange={(e) => setTempCommute({ ...tempCommute, pauwiStart: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="pauwiDuration" className="text-[10px] font-extrabold text-gray-600 uppercase">Duration</label>
                      <input
                        id="pauwiDuration"
                        type="text"
                        required
                        value={tempCommute.pauwiDuration}
                        onChange={(e) => setTempCommute({ ...tempCommute, pauwiDuration: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="pauwiType" className="text-[10px] font-extrabold text-gray-600 uppercase">Transit Mode</label>
                      <input
                        id="pauwiType"
                        type="text"
                        required
                        value={tempCommute.pauwiType}
                        onChange={(e) => setTempCommute({ ...tempCommute, pauwiType: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-3">
                      <label htmlFor="pauwiRoute" className="text-[10px] font-extrabold text-gray-600 uppercase">Transit Steps / Route Log</label>
                      <textarea
                        id="pauwiRoute"
                        required
                        rows={2}
                        value={tempCommute.pauwiRoute}
                        onChange={(e) => setTempCommute({ ...tempCommute, pauwiRoute: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon focus:outline-hidden focus:ring-1 focus:ring-riles-maroon resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Class Schedule & Sleep Recharge */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Academic Schedule */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" /> 3. Class Schedule
                  </h4>
                  <div className="space-y-3 rounded-xl border border-riles-gold/15 bg-white p-4">
                    <div className="space-y-1">
                      <label htmlFor="scheduleName" className="text-[10px] font-extrabold text-gray-600 uppercase">Block / Lecture Name</label>
                      <input
                        id="scheduleName"
                        type="text"
                        required
                        value={tempSchedule.name}
                        onChange={(e) => setTempSchedule({ ...tempSchedule, name: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="scheduleHours" className="text-[10px] font-extrabold text-gray-600 uppercase">Class Hours / Weekly Span</label>
                      <input
                        id="scheduleHours"
                        type="text"
                        required
                        value={tempSchedule.hours}
                        onChange={(e) => setTempSchedule({ ...tempSchedule, hours: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="scheduleLocation" className="text-[10px] font-extrabold text-gray-600 uppercase">Campus Location</label>
                      <input
                        id="scheduleLocation"
                        type="text"
                        required
                        value={tempSchedule.location}
                        onChange={(e) => setTempSchedule({ ...tempSchedule, location: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon"
                      />
                    </div>
                  </div>
                </div>

                {/* Sleep Lock */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-riles-maroon border-b border-riles-gold/20 pb-1 flex items-center gap-1.5">
                    <Moon className="h-4 w-4" /> 4. Health Lock (Sleep Window)
                  </h4>
                  <div className="space-y-3 rounded-xl border border-riles-gold/15 bg-white p-4">
                    <div className="space-y-1">
                      <label htmlFor="sleepWindow" className="text-[10px] font-extrabold text-gray-600 uppercase">Sleep Hours Range</label>
                      <input
                        id="sleepWindow"
                        type="text"
                        required
                        value={tempSleep.window}
                        onChange={(e) => setTempSleep({ ...tempSleep, window: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="sleepDuration" className="text-[10px] font-extrabold text-gray-600 uppercase">Recharge Duration</label>
                      <input
                        id="sleepDuration"
                        type="text"
                        required
                        value={tempSleep.duration}
                        onChange={(e) => setTempSleep({ ...tempSleep, duration: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 focus:border-riles-maroon"
                      />
                    </div>
                    <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-indigo-50 border border-indigo-150 p-2 text-[10px] text-indigo-700 leading-snug">
                      <Info className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>This critical recharge window reserves CPU compute allocation to evaluate study strategies.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-600 transition hover:bg-gray-50 active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-xl border border-riles-gold bg-riles-maroon px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition hover:bg-riles-maroon-dark active:scale-95"
                >
                  <Save className="h-4 w-4 text-riles-gold-light" />
                  Save Preferences
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
