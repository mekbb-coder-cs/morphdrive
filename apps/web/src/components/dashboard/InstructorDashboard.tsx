import React, { useState } from "react";
import { useDashboardStore, StepMistakeStat, ClassStudentRow } from "../../stores/useDashboardStore";
import {
  Users,
  TrendingUp,
  AlertTriangle,
  Download,
  Search,
  CheckCircle2,
  Clock,
  Award,
  Filter,
  BarChart3,
  Flame,
  FileSpreadsheet,
  AlertCircle,
  HelpCircle,
  ArrowUpDown,
  ShieldAlert,
} from "lucide-react";

export const InstructorDashboard: React.FC = () => {
  const { classStats, stepMistakes, classRoster, exportClassCsv } = useDashboardStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedMachineFilter, setSelectedMachineFilter] = useState<string>("ALL");
  const [csvExported, setCsvExported] = useState(false);

  // Filtered mistakes
  const filteredMistakes = stepMistakes.filter((m) => {
    if (selectedMachineFilter === "ALL") return true;
    return m.machineId === selectedMachineFilter;
  });

  // Filtered student roster
  const filteredRoster = classRoster.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportCsv = () => {
    exportClassCsv();
    setCsvExported(true);
    setTimeout(() => setCsvExported(false), 4000);
  };

  const getStatusBadge = (status: ClassStudentRow["status"]) => {
    switch (status) {
      case "EXCELLING":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Excelling
          </span>
        );
      case "ON_TRACK":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            On Track
          </span>
        );
      case "NEEDS_HELP":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
            <AlertCircle size={10} className="text-amber-400" />
            Needs Attention
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* ── Top Instructor Metrics Header ── */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121829]/95 via-[#0e1220]/90 to-[#0a0d17]/95 border border-indigo-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5 z-10">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-indigo-400/40 text-indigo-300 shadow-xl shadow-indigo-500/15">
            <Users size={32} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-lg text-white">Course Faculty Command Center</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                AERO-341 • FALL 2026
              </span>
            </div>
            <div className="text-xs text-gray-400">
              Interactive 3D Kinematics, Disassembly Lab &amp; Airworthiness Maintenance Curriculum
            </div>
          </div>
        </div>

        {/* CSV Export Action Button */}
        <div className="flex items-center gap-3 z-10 w-full md:w-auto">
          <button
            onClick={handleExportCsv}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-400 to-teal-400 text-black hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-cyan-400/20"
            title="Download full student gradebook and error analytics CSV"
          >
            <Download size={15} />
            <span>Export Gradebook &amp; Analytics (CSV)</span>
          </button>
        </div>
      </div>

      {/* CSV Export Success Toast */}
      {csvExported && (
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-3 shadow-lg shadow-emerald-500/10 animate-in fade-in duration-200">
          <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />
          <div className="flex-1">
            <strong>Export Generated:</strong> Standard RFC 4180 CSV with student rosters and step failure logs downloaded to your device.
          </div>
        </div>
      )}

      {/* ── Key Class KPI Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Students */}
        <div className="p-5 rounded-2xl bg-[#0e1220]/95 border border-white/10 backdrop-blur-xl space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span>Enrolled Cadets</span>
            <Users size={16} className="text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{classStats.totalEnrolled}</span>
            <span className="text-xs text-emerald-400 font-mono font-semibold">
              ({classStats.activeThisWeek} active this week)
            </span>
          </div>
          <div className="text-[11px] text-gray-400">90.6% weekly active participation rate</div>
        </div>

        {/* Average Completion */}
        <div className="p-5 rounded-2xl bg-[#0e1220]/95 border border-white/10 backdrop-blur-xl space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span>Curriculum Completion</span>
            <TrendingUp size={16} className="text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-cyan-300">{classStats.avgCompletionRate}%</span>
            <span className="text-xs text-gray-400 font-mono">avg / student</span>
          </div>
          <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-teal-400"
              style={{ width: `${classStats.avgCompletionRate}%` }}
            />
          </div>
        </div>

        {/* Average Assessment Score */}
        <div className="p-5 rounded-2xl bg-[#0e1220]/95 border border-white/10 backdrop-blur-xl space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span>Assessment Mastery</span>
            <Award size={16} className="text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-300">{classStats.avgAssessmentScore}%</span>
            <span className="text-xs text-amber-400 font-mono font-bold">Grade B+</span>
          </div>
          <div className="text-[11px] text-gray-400">Based on 3D part identification &amp; mechanics quizzes</div>
        </div>

        {/* Disassembly Lab Runs */}
        <div className="p-5 rounded-2xl bg-[#0e1220]/95 border border-white/10 backdrop-blur-xl space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span>Disassembly Attempts</span>
            <BarChart3 size={16} className="text-purple-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-purple-300">{classStats.totalDisassemblyRuns}</span>
            <span className="text-xs text-purple-400 font-mono">Total Runs</span>
          </div>
          <div className="text-[11px] text-gray-400 truncate">
            Highest challenge: <strong className="text-gray-300">{classStats.mostChallengingMachine.split(" ")[0]}</strong>
          </div>
        </div>
      </div>

      {/* ── Section: Common Mistakes & Step Failure Analytics ── */}
      <div className="p-6 rounded-3xl bg-[#0d111d]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded-md bg-red-500/20 text-red-400">
                <AlertTriangle size={15} />
              </span>
              <h2 className="text-base font-bold text-white">
                Step-Level Failure Analysis ("Which Step Fails Most")
              </h2>
            </div>
            <p className="text-xs text-gray-400">
              Pinpoints procedural bottlenecks and high-risk safety violations during disassembly runs.
            </p>
          </div>

          {/* Machine Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {["ALL", "landing-gear-strut", "turbine-stage", "single-cylinder-engine", "gearbox"].map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMachineFilter(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                  selectedMachineFilter === m
                    ? "bg-red-500/20 border-red-500/50 text-red-200 shadow-sm"
                    : "bg-white/[0.02] border-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {m === "ALL" ? "All Assemblies" : m.split("-")[0].toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Mistakes Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMistakes.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#090c15] border border-white/10 hover:border-red-500/40 transition-all space-y-4 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-white/5 text-cyan-300 border border-white/10 uppercase">
                    Step {stat.stepNumber} • {stat.machineId.split("-")[0]}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                      stat.hazardRisk === "HIGH"
                        ? "bg-red-500/15 border-red-500/40 text-red-300"
                        : stat.hazardRisk === "MEDIUM"
                        ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                        : "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                    }`}
                  >
                    {stat.hazardRisk} RISK
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-white leading-tight mb-1">{stat.stepTitle}</h3>
                  <div className="text-[11px] font-mono text-cyan-400">Target: {stat.targetPart}</div>
                </div>

                {/* Failure Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-400">Failure Frequency</span>
                    <span className="text-red-400 font-bold">{stat.failureRatePercent}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-300"
                      style={{ width: `${stat.failureRatePercent}%` }}
                    />
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 text-right">
                    {stat.failureCount} fails out of {stat.totalAttempts} runs
                  </div>
                </div>

                {/* Primary Root Cause Note */}
                <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/30 text-xs text-red-200 leading-relaxed flex items-start gap-2">
                  <ShieldAlert size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Common Student Mistake: </span>
                    {stat.primaryMistakeReason}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 text-[10px] font-mono text-gray-400 flex items-center justify-between">
                <span>Recommended Action:</span>
                <span className="text-cyan-300">Reinforce AMM Protocol</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Section: Class Performance Roster ── */}
      <div className="p-6 rounded-3xl bg-[#0d111d]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Users size={16} className="text-cyan-400" />
              <span>Student Performance Roster ({filteredRoster.length})</span>
            </h2>
            <p className="text-xs text-gray-400">
              Live tracking of individual student lab completion, speed records, and mistake rates.
            </p>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Box */}
            <div className="relative w-full sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by cadet name or email..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>

            {/* Status Pills */}
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
              {(["ALL", "EXCELLING", "ON_TRACK", "NEEDS_HELP"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold transition-all ${
                    statusFilter === st
                      ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-sm"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {st.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Roster Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 font-mono text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4">Cadet / Student</th>
                <th className="py-3 px-4">Machines Mastered</th>
                <th className="py-3 px-4">Avg Score</th>
                <th className="py-3 px-4">Fastest Run</th>
                <th className="py-3 px-4">Total Errors</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {filteredRoster.map((student) => (
                <tr key={student.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-sans font-bold text-white text-xs">{student.name}</div>
                    <div className="text-[10px] text-gray-500">{student.email}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-cyan-300">{student.machinesCompleted} / 4</span>
                      <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-cyan-400"
                          style={{ width: `${(student.machinesCompleted / 4) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-white">{student.avgScorePercent}%</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">{student.fastestDisassemblySec}s</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={
                        student.totalErrorsCommitted > 15
                          ? "text-red-400 font-bold"
                          : student.totalErrorsCommitted > 5
                          ? "text-amber-400 font-semibold"
                          : "text-emerald-400"
                      }
                    >
                      {student.totalErrorsCommitted} errors
                    </span>
                  </td>
                  <td className="py-3.5 px-4">{getStatusBadge(student.status)}</td>
                  <td className="py-3.5 px-4 text-right text-gray-400 font-sans text-xs">
                    {student.lastActive}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
