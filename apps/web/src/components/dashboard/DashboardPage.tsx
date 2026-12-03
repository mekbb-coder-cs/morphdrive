import React from "react";
import { useDashboardStore, DashboardRole } from "../../stores/useDashboardStore";
import { useGameStore } from "../../stores/useGameStore";
import { StudentDashboard } from "./StudentDashboard";
import { InstructorDashboard } from "./InstructorDashboard";
import { AdminPanel } from "./AdminPanel";
import {
  GraduationCap,
  Users,
  Shield,
  BarChart3,
  Car,
  Eye,
  Wrench,
  PackagePlus,
  BookOpen,
  LayoutDashboard,
} from "lucide-react";

export const DashboardPage: React.FC = () => {
  const { activeRole, setActiveRole } = useDashboardStore();
  const { setView } = useGameStore();

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#06080d] text-white flex flex-col select-none">
      {/* ── Top Master Header ── */}
      <header className="h-16 bg-[#080b12]/90 backdrop-blur-xl border-b border-white/10 px-6 flex items-center justify-between z-30 select-none text-white flex-shrink-0">
        {/* Brand & Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/40 text-cyan-300 shadow-lg shadow-cyan-500/10">
              <LayoutDashboard size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-base tracking-wider bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                  MORPHDRIVE
                </span>
                <span className="text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.2 rounded font-bold">
                  ANALYTICS &amp; ROLES
                </span>
              </div>
              <div className="text-[10px] text-gray-400 font-medium hidden sm:block">
                Role-Based Performance Dashboards • Class Analytics • Model Admin Console
              </div>
            </div>
          </div>

          <div className="h-6 w-px bg-white/10 hidden md:block" />

          {/* Interactive Role Switcher Pills */}
          <div className="flex items-center gap-1.5 bg-[#101422] p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveRole("STUDENT")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeRole === "STUDENT"
                  ? "bg-cyan-500/20 border border-cyan-400/60 text-cyan-200 shadow-md shadow-cyan-500/15"
                  : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <GraduationCap size={14} />
              <span>Student</span>
            </button>

            <button
              onClick={() => setActiveRole("INSTRUCTOR")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeRole === "INSTRUCTOR"
                  ? "bg-indigo-500/20 border border-indigo-400/60 text-indigo-200 shadow-md shadow-indigo-500/15"
                  : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Users size={14} />
              <span>Instructor</span>
            </button>

            <button
              onClick={() => setActiveRole("ADMIN")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeRole === "ADMIN"
                  ? "bg-purple-500/20 border border-purple-400/60 text-purple-200 shadow-md shadow-purple-500/15"
                  : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Shield size={14} />
              <span>Admin</span>
            </button>
          </div>
        </div>

        {/* Global Navigation Controls */}
        <div className="flex items-center gap-2">
          {/* Learning Lab */}
          <button
            onClick={() => setView("LEARN")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-indigo-400/30 text-indigo-300 hover:bg-indigo-500/20 hover:text-white transition-all shadow-sm"
            title="Open Learning Lab with Guided Lessons & AMM"
          >
            <BookOpen size={14} />
            <span className="hidden sm:inline">Learning Lab</span>
          </button>

          {/* Inspect 3D */}
          <button
            onClick={() => setView("INSPECT")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20 hover:text-white transition-all shadow-sm"
            title="Switch to 3D Inspection Lab"
          >
            <Eye size={14} />
            <span className="hidden sm:inline">Inspect 3D</span>
          </button>

          {/* Disassembly Lab */}
          <button
            onClick={() => setView("DISASSEMBLE")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/20 hover:text-white transition-all shadow-sm"
            title="Switch to Disassembly Lab"
          >
            <Wrench size={14} />
            <span className="hidden sm:inline">Disassembly</span>
          </button>

          {/* Reassembly Lab */}
          <button
            onClick={() => setView("REASSEMBLE")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-teal-400/30 text-teal-300 hover:bg-teal-500/20 hover:text-white transition-all shadow-sm"
            title="Switch to Reassembly Lab"
          >
            <PackagePlus size={14} />
            <span className="hidden sm:inline">Reassembly</span>
          </button>

          {/* Garage */}
          <button
            onClick={() => setView("GARAGE")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all"
            title="Switch to Morphing Vehicle Garage"
          >
            <Car size={14} />
            <span className="hidden sm:inline">Garage</span>
          </button>
        </div>
      </header>

      {/* ── Main Scrollable Content Viewport ── */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        {activeRole === "STUDENT" && <StudentDashboard />}
        {activeRole === "INSTRUCTOR" && <InstructorDashboard />}
        {activeRole === "ADMIN" && <AdminPanel />}
      </main>
    </div>
  );
};
