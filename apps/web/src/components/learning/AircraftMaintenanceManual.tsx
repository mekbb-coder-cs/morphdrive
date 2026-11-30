import React from "react";
import { useLearningStore } from "../../stores/useLearningStore";
import { MAINTENANCE_PROCEDURES } from "../../data/learningData";
import {
  FileText,
  AlertTriangle,
  CheckSquare,
  Square,
  ShieldAlert,
  Wrench,
  Clock,
  UserCheck,
  CheckCircle2,
} from "lucide-react";

export const AircraftMaintenanceManual: React.FC = () => {
  const {
    currentMachineId,
    activeProcedureId,
    completedProcedureSteps,
    setActiveProcedure,
    toggleProcedureStep,
  } = useLearningStore();

  const filtered = MAINTENANCE_PROCEDURES.filter(
    (p) => p.machineId === currentMachineId
  );
  const procedures = filtered.length > 0 ? filtered : MAINTENANCE_PROCEDURES;

  const activeProcedure =
    procedures.find((p) => p.id === activeProcedureId) || procedures[0];

  if (!activeProcedure) {
    return (
      <div className="p-8 text-center text-gray-400 font-mono">
        No Aircraft Maintenance Manual (AMM) procedures logged for this assembly.
      </div>
    );
  }

  const completedCount = completedProcedureSteps.length;
  const totalCount = activeProcedure.steps.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 p-6 overflow-y-auto">
      {/* Left Procedure Selector */}
      <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-3">
        <div className="p-4 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl">
          <div className="flex items-center gap-2 mb-1 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <FileText size={14} />
            <span>Airworthiness Manuals</span>
          </div>
          <h2 className="text-base font-bold text-white mb-2">FAA / EASA AMM Protocols</h2>
          <p className="text-xs text-gray-400 leading-relaxed">
            Standard operating procedures for aerospace certified mechanics and technicians.
          </p>
        </div>

        {/* Procedures List */}
        <div className="space-y-2">
          {procedures.map((proc) => {
            const isSelected = activeProcedure?.id === proc.id;

            return (
              <button
                key={proc.id}
                onClick={() => setActiveProcedure(proc.id)}
                className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-cyan-500/15 border-cyan-400/50 text-white shadow-lg shadow-cyan-500/10"
                    : "bg-[#0c0e15] border-white/5 text-gray-400 hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                    {proc.ataChapter}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    {proc.intervalRequirement}
                  </span>
                </div>
                <div className="text-xs font-semibold text-white truncate">{proc.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Procedure Content */}
      <div className="flex-1 max-w-4xl flex flex-col gap-6">
        <div className="p-6 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
          {/* Procedure Header */}
          <div className="pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {activeProcedure.ataChapter}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  Target: {activeProcedure.applicableAircraft}
                </span>
              </div>
              <h1 className="text-xl font-bold text-white">{activeProcedure.title}</h1>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <div className="text-right">
                <div className="text-[10px] text-gray-400">Checklist Sign-off</div>
                <div className="text-emerald-400 font-bold">
                  {completedCount}/{totalCount} ({progressPercent}%)
                </div>
              </div>
            </div>
          </div>

          {/* Special Tools & PPE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-300">
                <Wrench size={14} />
                <span>MANDATORY GSE / SPECIAL TOOLS</span>
              </div>
              <ul className="space-y-1 text-xs text-gray-300">
                {activeProcedure.specialTools.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-300">
                <UserCheck size={14} />
                <span>PERSONNEL &amp; PPE REQUIREMENTS</span>
              </div>
              <div className="text-xs text-gray-300 mb-2 font-mono">
                Authorisation: {activeProcedure.requiredPersonnel}
              </div>
              <ul className="space-y-1 text-xs text-gray-300">
                {activeProcedure.ppeRequired.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Safety Warnings Banner */}
          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/40 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400">
              <ShieldAlert size={16} />
              <span>CRITICAL AIRWORTHINESS WARNINGS</span>
            </div>
            <ul className="space-y-1.5 text-xs text-red-200">
              {activeProcedure.safetyPrecautions.map((sp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <AlertTriangle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <span>{sp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step-by-Step Task Checklist */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Step-by-Step Execution Sequence
            </span>

            <div className="space-y-2.5">
              {activeProcedure.steps.map((st) => {
                const isChecked = completedProcedureSteps.includes(st.step);

                return (
                  <div
                    key={st.step}
                    onClick={() => toggleProcedureStep(st.step)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isChecked
                        ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-200"
                        : "bg-white/[0.02] border-white/5 text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 text-cyan-400 flex-shrink-0">
                        {isChecked ? (
                          <CheckSquare size={18} className="text-emerald-400" />
                        ) : (
                          <Square size={18} className="text-gray-500" />
                        )}
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">Step {st.step}</span>
                          <span className="text-[10px] font-mono text-cyan-300">
                            Tolerance: {st.acceptanceTolerance}
                          </span>
                        </div>

                        <p className="text-xs leading-relaxed">{st.action}</p>

                        {st.criticalNotes && (
                          <div className="text-[10px] font-mono text-amber-300/80 mt-1">
                            Note: {st.criticalNotes}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
