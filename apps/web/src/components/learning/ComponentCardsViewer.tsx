import React from "react";
import { useLearningStore } from "../../stores/useLearningStore";
import { COMPONENT_CARDS } from "../../data/learningData";
import { useInspectionStore } from "../../stores/useInspectionStore";
import { useGameStore } from "../../stores/useGameStore";
import {
  RotateCcw,
  Eye,
  Layers,
  Shield,
  Activity,
  Thermometer,
  Wrench,
  Clock,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export const ComponentCardsViewer: React.FC = () => {
  const { currentMachineId, selectedCardId, isCardFlipped, selectCard, toggleCardFlip } =
    useLearningStore();

  const { setMachineId: setInspectMachineId, selectPart } = useInspectionStore();
  const { setView } = useGameStore();

  const cards = COMPONENT_CARDS.filter((c) => c.machineId === currentMachineId);

  const activeCard = cards.find((c) => c.id === selectedCardId) || cards[0];

  const handleInspect = (meshName: string) => {
    setInspectMachineId(currentMachineId);
    selectPart(meshName);
    setView("INSPECT");
  };

  if (!cards.length) {
    return (
      <div className="p-8 text-center text-gray-400 font-mono">
        No component cards available for this mechanism.
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 p-6 overflow-y-auto">
      {/* Left List of Cards */}
      <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-2">
        <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs font-mono text-gray-400">
          Component Specification Cards ({cards.length})
        </div>

        <div className="space-y-1.5 overflow-y-auto pr-1 flex-1">
          {cards.map((c) => {
            const isSelected = activeCard?.id === c.id;

            return (
              <button
                key={c.id}
                onClick={() => selectCard(c.id)}
                className={`w-full p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-cyan-500/15 border-cyan-400/50 text-white shadow-lg shadow-cyan-500/10"
                    : "bg-[#0c0e15] border-white/5 text-gray-400 hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs font-semibold truncate text-white">{c.displayName}</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-cyan-300">
                    {c.category}
                  </span>
                </div>
                <div className="text-[10px] font-mono text-gray-500 truncate">{c.material}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Active Flip Card */}
      {activeCard && (
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-xl">
            {/* The 3D Flip Container */}
            <div
              onClick={toggleCardFlip}
              className="relative w-full cursor-pointer select-none transition-transform duration-500 perspective-1000 group"
            >
              <div
                className={`w-full min-h-[460px] rounded-3xl p-8 backdrop-blur-2xl border transition-all duration-500 flex flex-col justify-between shadow-2xl ${
                  !isCardFlipped
                    ? "bg-gradient-to-br from-[#121624] via-[#0d101a] to-[#0a0c14] border-cyan-500/30 shadow-cyan-500/5"
                    : "bg-gradient-to-br from-[#1a1824] via-[#120f1c] to-[#0a0812] border-purple-500/30 shadow-purple-500/5"
                }`}
              >
                {/* Front Side: Functional Spec */}
                {!isCardFlipped ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-white/10">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 uppercase">
                            {activeCard.category}
                          </span>
                          <span className="text-[10px] font-mono text-gray-500">
                            Mesh: {activeCard.meshName}
                          </span>
                        </div>
                        <h2 className="text-2xl font-bold text-white">{activeCard.displayName}</h2>
                      </div>

                      <div className="text-right font-mono text-xs">
                        <span className="text-gray-400">Mass: </span>
                        <span className="text-cyan-300 font-bold">{activeCard.massKg} kg</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">
                        Primary Mechanical Role
                      </span>
                      <p className="text-sm text-gray-200 leading-relaxed bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                        {activeCard.primaryFunction}
                      </p>
                    </div>

                    {/* Quick Engineering Metrics */}
                    <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-0.5">Material Spec</div>
                        <div className="font-semibold text-cyan-200 truncate">
                          {activeCard.material}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-0.5">Yield Strength</div>
                        <div className="font-semibold text-teal-300">
                          {activeCard.yieldStrengthMpa} MPa
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-0.5">Operating Temp</div>
                        <div className="font-semibold text-amber-300 truncate">
                          {activeCard.operatingTempRange}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-0.5">Inspection Cycle</div>
                        <div className="font-semibold text-purple-300">
                          {activeCard.inspectionIntervalHours} Flight Hrs
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Back Side: Failure Modes & NDT Inspection */
                  <div className="space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-white/10">
                      <div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30 uppercase">
                          MAINTENANCE &amp; RELIABILITY
                        </span>
                        <h2 className="text-xl font-bold text-white mt-1">
                          {activeCard.displayName}
                        </h2>
                      </div>
                      <RotateCcw size={16} className="text-purple-400" />
                    </div>

                    {/* Common Failure Modes */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-red-400 uppercase tracking-wider font-semibold">
                        Known Degradation &amp; Failure Modes
                      </span>
                      <div className="space-y-1.5">
                        {activeCard.commonFailureModes.map((fm, i) => (
                          <div
                            key={i}
                            className="p-2.5 rounded-lg bg-red-950/20 border border-red-500/20 text-xs text-red-200 flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            <span>{fm}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Inspection & Lubrication */}
                    <div className="space-y-3 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-0.5">
                          Standard NDT Inspection Method
                        </div>
                        <div className="text-gray-200">{activeCard.inspectionMethod}</div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                        <div className="text-[10px] text-gray-400 mb-0.5">Lubrication Standard</div>
                        <div className="text-cyan-300">{activeCard.lubricationSpec}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <RotateCcw size={12} className="text-cyan-400" />
                    <span>Click anywhere to flip card</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInspect(activeCard.meshName);
                    }}
                    className="flex items-center gap-1 text-cyan-300 hover:text-white font-semibold transition-colors"
                  >
                    <span>View in 3D</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
