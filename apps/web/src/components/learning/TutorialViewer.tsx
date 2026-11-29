import React from "react";
import { useLearningStore } from "../../stores/useLearningStore";
import { TUTORIALS_DATA } from "../../data/learningData";
import { useInspectionStore } from "../../stores/useInspectionStore";
import { useGameStore } from "../../stores/useGameStore";
import { StepVisualSchematic } from "./StepVisualSchematic";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  Eye,
  ShieldAlert,
} from "lucide-react";

export const TutorialViewer: React.FC = () => {
  const {
    currentMachineId,
    activeTutorialStep,
    completedTutorialSteps,
    nextTutorialStep,
    prevTutorialStep,
    setTutorialStep,
  } = useLearningStore();

  const { setMachineId: setInspectMachineId, selectPart } = useInspectionStore();
  const { setView } = useGameStore();

  const tutorial = TUTORIALS_DATA[currentMachineId];

  if (!tutorial) {
    return (
      <div className="p-8 text-center text-gray-400 font-mono">
        No interactive tutorial module currently available for this mechanism.
      </div>
    );
  }

  const currentStep = tutorial.steps[activeTutorialStep];
  const progressPercent = Math.round(
    ((activeTutorialStep + 1) / tutorial.steps.length) * 100
  );

  const handleInspectPart = (meshName: string) => {
    setInspectMachineId(currentMachineId);
    selectPart(meshName);
    setView("INSPECT");
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 p-6 overflow-y-auto">
      {/* Left Column: Step Navigation List */}
      <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-3">
        <div className="p-4 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl">
          <div className="flex items-center gap-2 mb-2 text-cyan-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <BookOpen size={14} />
            <span>Interactive Module</span>
          </div>
          <h2 className="text-base font-bold text-white mb-1">{tutorial.title}</h2>
          <p className="text-xs text-gray-400 mb-4 leading-relaxed">{tutorial.overview}</p>

          <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
            <span>Overall Progress</span>
            <span className="text-cyan-300 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-teal-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Steps List */}
        <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
          {tutorial.steps.map((s, idx) => {
            const isActive = idx === activeTutorialStep;
            const isCompleted = completedTutorialSteps.includes(idx);

            return (
              <button
                key={s.stepNumber}
                onClick={() => setTutorialStep(idx)}
                className={`w-full p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                  isActive
                    ? "bg-cyan-500/15 border-cyan-400/50 text-white shadow-lg shadow-cyan-500/10"
                    : isCompleted
                    ? "bg-[#0c0e15] border-emerald-500/30 text-gray-300 hover:bg-white/5"
                    : "bg-[#0c0e15] border-white/5 text-gray-400 hover:bg-white/5"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 mt-0.5 ${
                    isActive
                      ? "bg-cyan-400 text-black"
                      : isCompleted
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                      : "bg-gray-800 text-gray-400"
                  }`}
                >
                  {isCompleted ? <CheckCircle2 size={13} /> : s.stepNumber}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold truncate leading-tight mb-0.5">
                    {s.title}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 truncate">
                    {s.partDisplayName}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Detailed Step Card */}
      {currentStep && (
        <div className="flex-1 flex flex-col gap-4 max-w-4xl">
          <div className="p-6 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl flex-1 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      STEP {currentStep.stepNumber} OF {tutorial.steps.length}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                      {currentStep.calloutBadge}
                    </span>
                  </div>
                  <h1 className="text-xl font-bold text-white">{currentStep.title}</h1>
                </div>

                {/* Inspect in 3D Button */}
                <button
                  onClick={() => handleInspectPart(currentStep.targetMeshName)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/30 hover:text-white transition-all shadow-md shadow-cyan-500/10"
                >
                  <Eye size={14} />
                  <span>Inspect in 3D Lab</span>
                </button>
              </div>

              {/* Summary */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">
                  Procedure Summary
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{currentStep.summary}</p>
              </div>

              {/* Technical Schematic Diagram with Interactive Part Callouts */}
              <StepVisualSchematic machineId={currentMachineId} step={currentStep} />

              {/* Mechanical Principles */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-teal-300">
                  <Sparkles size={14} />
                  <span>MECHANICAL PRINCIPLES &amp; PHYSICS</span>
                </div>
                <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 text-xs text-gray-300 leading-relaxed space-y-2">
                  <p>{currentStep.mechanicalPrinciples}</p>
                </div>
              </div>

              {/* Inspection Criteria */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
                  <CheckCircle2 size={14} />
                  <span>AIRWORTHINESS &amp; INSPECTION CRITERIA</span>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {currentStep.inspectionCriteria.map((c, i) => (
                    <li
                      key={i}
                      className="p-3 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-gray-300 flex items-start gap-2"
                    >
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools Required & Safety Warnings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tools */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-300">
                    <Wrench size={14} />
                    <span>TOOLS &amp; INSTRUMENTATION</span>
                  </div>
                  <div className="space-y-1.5">
                    {currentStep.toolsRequired.map((t, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-xs font-mono text-cyan-200 flex items-center gap-2"
                      >
                        <Wrench size={12} className="text-cyan-400 opacity-60" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Safety Warnings */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-400">
                    <ShieldAlert size={14} />
                    <span>SAFETY PRECAUTIONS</span>
                  </div>
                  <div className="space-y-1.5">
                    {currentStep.safetyWarnings.map((w, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg bg-red-950/30 border border-red-500/30 text-xs text-red-200 leading-snug flex items-start gap-2"
                      >
                        <AlertTriangle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-6">
              <button
                onClick={prevTutorialStep}
                disabled={activeTutorialStep === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 disabled:opacity-30 transition-all"
              >
                <ChevronLeft size={16} />
                <span>Previous Step</span>
              </button>

              <div className="text-xs font-mono text-gray-400">
                Step {activeTutorialStep + 1} of {tutorial.steps.length}
              </div>

              <button
                onClick={nextTutorialStep}
                disabled={activeTutorialStep >= tutorial.steps.length - 1}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-teal-400 text-black font-bold hover:brightness-110 disabled:opacity-40 transition-all shadow-lg shadow-cyan-500/20"
              >
                <span>Complete &amp; Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
