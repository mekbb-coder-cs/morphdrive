import React from "react";
import { useDashboardStore, StudentBadge } from "../../stores/useDashboardStore";
import { useInspectionStore } from "../../stores/useInspectionStore";
import { useDisassemblyStore } from "../../stores/useDisassemblyStore";
import { useReassemblyStore } from "../../stores/useReassemblyStore";
import { useLearningStore } from "../../stores/useLearningStore";
import { useGameStore } from "../../stores/useGameStore";
import {
  Trophy,
  Award,
  Zap,
  Clock,
  CheckCircle2,
  AlertCircle,
  Wrench,
  Eye,
  ShieldCheck,
  Flame,
  Sliders,
  Play,
  ExternalLink,
  ChevronRight,
  GraduationCap,
  Car,
  Sparkles,
  BookOpen,
  PackagePlus,
} from "lucide-react";

export const StudentDashboard: React.FC = () => {
  const { studentUser, studentProgress, studentBadges, bestLapTimeMs } = useDashboardStore();
  const { setView } = useGameStore();

  const completedCount = studentProgress.filter((p) => p.masteryPercent === 100).length;
  const avgAccuracy = Math.round(
    studentProgress.reduce((acc, p) => acc + p.quizScorePercent, 0) / studentProgress.length
  );
  const overallMastery = Math.round(
    studentProgress.reduce((acc, p) => acc + p.masteryPercent, 0) / studentProgress.length
  );

  const formatLapTime = (ms: number) => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const millis = ms % 1000;
    return `${mins}:${secs.toString().padStart(2, "0")}.${millis.toString().padStart(3, "0")}`;
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case "Eye":
        return <Eye size={18} />;
      case "Zap":
        return <Zap size={18} />;
      case "CheckCircle":
        return <CheckCircle2 size={18} />;
      case "Flame":
        return <Flame size={18} />;
      case "ShieldCheck":
        return <ShieldCheck size={18} />;
      case "Wrench":
        return <Wrench size={18} />;
      case "Sliders":
        return <Sliders size={18} />;
      default:
        return <Award size={18} />;
    }
  };

  const handleLaunchInspect = (machineId: string) => {
    useInspectionStore.getState().setMachineId(machineId);
    setView("INSPECT");
  };

  const handleLaunchDisassembly = (machineId: string) => {
    useDisassemblyStore.getState().setMachineId(machineId);
    setView("DISASSEMBLE");
  };

  const handleLaunchReassembly = (machineId: string) => {
    useReassemblyStore.getState().setMachineId(machineId);
    setView("REASSEMBLE");
  };

  const handleLaunchLearning = (machineId: string) => {
    useLearningStore.getState().setMachineId(machineId);
    setView("LEARN");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* ── Top Student Hero Banner ── */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121626]/95 via-[#0d101d]/90 to-[#090b14]/95 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Glow orb */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5 z-10">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-500 p-0.5 shadow-xl shadow-cyan-500/20">
              <img
                src={studentUser.avatarUrl}
                alt={studentUser.name}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 p-1 bg-cyan-400 text-black rounded-lg text-[10px] font-bold shadow-md">
              LVL 4
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-white tracking-tight">{studentUser.name}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                CADET APPRENTICE
              </span>
            </div>
            <div className="text-xs text-gray-300">{studentUser.program}</div>
            <div className="text-[11px] font-mono text-gray-400">{studentUser.institution}</div>
          </div>
        </div>

        {/* Global Progress Gauge */}
        <div className="flex items-center gap-6 z-10 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 flex items-center justify-center">
              {/* Circular Gauge */}
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-800"
                  strokeWidth="3.2"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-cyan-400 transition-all duration-1000 ease-out"
                  strokeDasharray={`${overallMastery}, 100`}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-base font-bold text-white font-mono">{overallMastery}%</span>
                <span className="text-[8px] font-mono text-cyan-300 uppercase">Mastery</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold text-white">Curriculum Completion</div>
              <div className="text-[11px] text-gray-400">
                {completedCount} of {studentProgress.length} Assemblies Fully Mastered
              </div>
              <div className="flex items-center gap-2 pt-0.5">
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {avgAccuracy}% Avg Quiz Score
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  7/8 Badges Unlocked
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Completed & In-Progress Machines Grid ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <GraduationCap size={18} className="text-cyan-400" />
              <span>Machine Assemblies &amp; Disassembly Progress</span>
            </h2>
            <p className="text-xs text-gray-400">
              Interactive inspection, kinematic morphing, and precision mechanical teardown status.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 px-2.5 py-1 rounded-xl">
            {completedCount} of {studentProgress.length} Completed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {studentProgress.map((item) => {
            const isDone = item.masteryPercent === 100;

            return (
              <div
                key={item.machineId}
                className="p-5 rounded-2xl bg-[#0c0f1a]/90 border border-white/10 hover:border-cyan-500/40 backdrop-blur-xl transition-all shadow-xl flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      {item.category}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        isDone
                          ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                          : "bg-amber-500/15 border-amber-500/40 text-amber-300"
                      }`}
                    >
                      {isDone ? "100% MASTERED" : `${item.masteryPercent}% IN PROGRESS`}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {item.name}
                  </h3>

                  {/* Progress Bar */}
                  <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden mt-3 mb-4">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isDone
                          ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                          : "bg-gradient-to-r from-amber-500 to-orange-400"
                      }`}
                      style={{ width: `${item.masteryPercent}%` }}
                    />
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-2 font-mono text-center">
                    <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] text-gray-400">Best Teardown</div>
                      <div className="text-xs font-bold text-cyan-300 mt-0.5">
                        {item.bestDisassemblySeconds}s
                      </div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] text-gray-400">Best Reassembly</div>
                      <div className="text-xs font-bold text-teal-300 mt-0.5">
                        {item.bestReassemblySeconds}s
                      </div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] text-gray-400">Quiz Grade</div>
                      <div className="text-xs font-bold text-amber-300 mt-0.5">
                        {item.quizScorePercent}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="flex items-center gap-1.5 pt-3 border-t border-white/10 text-xs">
                  <button
                    onClick={() => handleLaunchInspect(item.machineId)}
                    className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 transition-all flex items-center justify-center gap-1 font-semibold"
                  >
                    <Eye size={12} className="text-cyan-400" />
                    <span>Inspect</span>
                  </button>

                  <button
                    onClick={() => handleLaunchDisassembly(item.machineId)}
                    className="flex-1 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 transition-all flex items-center justify-center gap-1 font-semibold"
                  >
                    <Wrench size={12} />
                    <span>Disassemble</span>
                  </button>

                  <button
                    onClick={() => handleLaunchReassembly(item.machineId)}
                    className="flex-1 py-1.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/30 text-teal-300 transition-all flex items-center justify-center gap-1 font-semibold"
                  >
                    <PackagePlus size={12} />
                    <span>Reassemble</span>
                  </button>

                  <button
                    onClick={() => handleLaunchLearning(item.machineId)}
                    className="p-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 transition-all"
                    title="Open Learning Modules & AMM"
                  >
                    <BookOpen size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Best Times & Racing Sandbox Benchmarks ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Disassembly Best Times */}
        <div className="md:col-span-2 p-6 rounded-2xl bg-[#0c0f1a]/90 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                <Clock size={16} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Record Teardown &amp; Assembly Times</h3>
                <div className="text-[11px] text-gray-400 font-mono">Personal Best Disassembly Logs</div>
              </div>
            </div>
            <span className="text-[10px] font-mono text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30">
              DAG TIMED RUNS
            </span>
          </div>

          <div className="space-y-2">
            {studentProgress.map((p, idx) => (
              <div
                key={p.machineId}
                className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs font-mono"
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-md bg-white/5 border border-white/10 flex items-center justify-center font-bold text-cyan-400 text-[10px]">
                    0{idx + 1}
                  </span>
                  <span className="font-semibold text-white">{p.name}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-gray-400 text-[10px]">Disassembly: </span>
                    <span className="text-emerald-400 font-bold">{p.bestDisassemblySeconds}s</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400 text-[10px]">Reassembly: </span>
                    <span className="text-teal-400 font-bold">{p.bestReassemblySeconds}s</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Proving Ground Test Track */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#121626] to-[#0c0f1a] border border-cyan-500/30 backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                Proving Ground Track
              </span>
              <Car size={16} className="text-cyan-400" />
            </div>
            <h3 className="text-base font-bold text-white">High-Speed Benchmark</h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Fastest lap achieved during continuous morphing tests on the physics test track.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/40 text-center font-mono">
            <div className="text-[10px] text-cyan-300 uppercase tracking-widest font-semibold">
              Personal Record
            </div>
            <div className="text-2xl font-black text-white mt-1 tracking-wider">
              {formatLapTime(bestLapTimeMs)}
            </div>
            <div className="text-[10px] text-gray-400 mt-1">
              Vehicle: Spectre Variable-Sweep • Top Speed: 284 km/h
            </div>
          </div>

          <button
            onClick={() => setView("DRIVING")}
            className="w-full py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-400 to-teal-400 text-black hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-cyan-400/20 flex items-center justify-center gap-2"
          >
            <Play size={14} fill="currentColor" />
            <span>Launch Test Track</span>
          </button>
        </div>
      </div>

      {/* ── Student Badges & Accomplishments ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Award size={18} className="text-amber-400" />
              <span>Certifications &amp; Achievement Badges</span>
            </h2>
            <p className="text-xs text-gray-400">
              Honors earned for assembly speed, tolerance precision, and FAA airworthiness standards.
            </p>
          </div>
          <span className="text-xs font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-xl">
            {studentBadges.filter((b) => b.unlocked).length} / {studentBadges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {studentBadges.map((badge) => {
            const isUnlocked = badge.unlocked;

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                  isUnlocked
                    ? "bg-[#0e121e]/90 border-amber-500/30 hover:border-amber-400/60 shadow-lg shadow-amber-500/5"
                    : "bg-[#080a12]/60 border-white/5 opacity-50"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isUnlocked
                          ? "bg-gradient-to-br from-amber-400/20 to-orange-500/20 text-amber-300 border border-amber-400/40 shadow-md shadow-amber-500/15"
                          : "bg-white/5 text-gray-500 border border-white/5"
                      }`}
                    >
                      {getBadgeIcon(badge.iconName)}
                    </div>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-400 uppercase">
                      {badge.category}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-bold text-white">{badge.title}</div>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 mt-3 text-[10px] font-mono flex items-center justify-between">
                  {isUnlocked ? (
                    <>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 size={11} /> Unlocked
                      </span>
                      <span className="text-gray-500">{badge.unlockedAt}</span>
                    </>
                  ) : (
                    <span className="text-gray-500 flex items-center gap-1">
                      <AlertCircle size={11} /> Locked
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
