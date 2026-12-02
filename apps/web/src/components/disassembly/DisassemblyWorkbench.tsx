import React, { useEffect, useRef, useState } from "react";
import { useDisassemblyStore } from "../../stores/useDisassemblyStore";
import { MachineMetadata } from "../../data/machinesData";
import {
  MACHINE_DAGS,
  checkDisassemblyRule,
  getRemovableParts,
} from "../../data/dependencyGraph";
import {
  Undo2,
  Redo2,
  Lightbulb,
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Unlock,
  Wrench,
  X,
  Sparkles,
  Trophy,
  ChevronDown,
  ChevronRight,
  Keyboard,
  ListOrdered,
  Network,
} from "lucide-react";

interface Props {
  metadata: MachineMetadata;
}

export const DisassemblyWorkbench: React.FC<Props> = ({ metadata }) => {
  const {
    currentMachineId,
    disassembledParts,
    undoStack,
    redoStack,
    selectedPartMesh,
    hintMessage,
    errorNotice,
    score,
    errorCount,
    isComplete,
    attemptDisassemblePart,
    animateNextStep,
    undo,
    redo,
    showNextStepHint,
    clearHint,
    clearErrorNotice,
    resetDisassembly,
    selectPart,
  } = useDisassemblyStore();

  const [dagOpen, setDagOpen] = useState(true);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [showHotkeys, setShowHotkeys] = useState(false);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dag = MACHINE_DAGS[currentMachineId];
  const totalParts = Object.keys(dag?.rules || {}).length;
  const progressPercent = Math.round((disassembledParts.length / (totalParts || 1)) * 100);

  const selectedRule = selectedPartMesh ? dag?.rules[selectedPartMesh] : null;
  const selectedStatus = selectedPartMesh
    ? checkDisassemblyRule(currentMachineId, selectedPartMesh, disassembledParts)
    : null;
  const isSelectedDisassembled = selectedPartMesh ? disassembledParts.includes(selectedPartMesh) : false;

  // Auto-dismiss error toast after 3.5s
  useEffect(() => {
    if (errorNotice) {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => {
        clearErrorNotice();
      }, 3500);
    }
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, [errorNotice, clearErrorNotice]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.ctrlKey || e.metaKey) && e.key === "z") { e.preventDefault(); undo(); return; }
      if ((e.ctrlKey || e.metaKey) && (e.key === "y" || (e.shiftKey && e.key === "z"))) { e.preventDefault(); redo(); return; }
      switch (e.key) {
        case "h": case "H": showNextStepHint(); break;
        case "n": case "N": animateNextStep(); break;
        case "r": case "R": resetDisassembly(); break;
        case "Escape": selectPart(null); clearHint(); clearErrorNotice(); setShowHotkeys(false); break;
        case "?": setShowHotkeys(p => !p); break;
        case " ":
          e.preventDefault();
          if (selectedPartMesh && !isSelectedDisassembled && selectedStatus?.allowed) {
            attemptDisassemblePart(selectedPartMesh);
          }
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPartMesh, isSelectedDisassembled, selectedStatus, undo, redo, showNextStepHint, animateNextStep, resetDisassembly, selectPart, clearHint, clearErrorNotice, attemptDisassemblePart]);

  const removable = getRemovableParts(currentMachineId, disassembledParts);

  return (
    <>
      {/* ── Top Control Bar ── */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 flex items-center gap-2.5 p-2.5 rounded-2xl bg-[#0d1017]/95 backdrop-blur-xl border border-white/10 shadow-2xl z-20 text-white select-none">
        {/* Progress */}
        <div className="flex items-center gap-3 px-3 py-1 bg-[#141824] rounded-xl border border-white/5">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-mono">Progress</span>
            <span className="text-xs font-bold text-cyan-300 font-mono">
              {disassembledParts.length}/{totalParts} ({progressPercent}%)
            </span>
          </div>
          <div className="w-20 bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Score */}
        <div className="flex items-center gap-2 px-3 py-1 bg-[#141824] rounded-xl border border-white/5">
          <Trophy size={14} className="text-amber-400" />
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-mono">Score</span>
            <span className="text-xs font-bold text-amber-300 font-mono">{score} pts</span>
          </div>
          {errorCount > 0 && (
            <span className="text-[10px] font-mono text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">
              {errorCount} err
            </span>
          )}
        </div>

        {/* Ready parts badge */}
        {removable.length > 0 && !isComplete && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-400/40 rounded-xl">
            <Unlock size={12} className="text-emerald-400" />
            <span className="text-[11px] font-bold text-emerald-300">{removable.length} ready</span>
          </div>
        )}

        <div className="w-px h-6 bg-white/10" />

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          <button onClick={undo} disabled={undoStack.length === 0}
            className="p-2 rounded-xl text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-all"
            title="Undo (Ctrl+Z)">
            <Undo2 size={16} />
          </button>
          <button onClick={redo} disabled={redoStack.length === 0}
            className="p-2 rounded-xl text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 disabled:opacity-30 transition-all"
            title="Redo (Ctrl+Y)">
            <Redo2 size={16} />
          </button>

          <button onClick={showNextStepHint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/30 transition-all"
            title="Highlight Next Step (H)">
            <Lightbulb size={14} />
            <span className="hidden sm:inline">Hint</span>
          </button>

          <button onClick={animateNextStep} disabled={isComplete}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/30 disabled:opacity-40 transition-all"
            title="Animate Next Step (N)">
            <Play size={14} />
            <span className="hidden sm:inline">Auto Step</span>
          </button>

          <button onClick={resetDisassembly}
            className="p-2 rounded-xl text-gray-400 hover:text-cyan-300 bg-white/5 hover:bg-white/10 transition-colors"
            title="Reset Assembly (R)">
            <RotateCcw size={16} />
          </button>

          <button onClick={() => setShowHotkeys(p => !p)}
            className={`p-2 rounded-xl transition-colors ${showHotkeys ? "text-cyan-300 bg-cyan-500/15 border border-cyan-400/40" : "text-gray-400 hover:text-white bg-white/5"}`}
            title="Keyboard Shortcuts (?)">
            <Keyboard size={16} />
          </button>
        </div>
      </div>

      {/* ── Left Sidebar: DAG Status + History ── */}
      <div className="absolute left-4 top-24 bottom-6 w-72 flex flex-col gap-2 z-20 select-none">

        {/* DAG Dependency Panel */}
        <div className="flex flex-col bg-[#0d1017]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl text-white overflow-hidden flex-1 min-h-0">
          <button
            onClick={() => setDagOpen(p => !p)}
            className="flex items-center justify-between p-3.5 border-b border-white/10 bg-[#0a0c12]/60 hover:bg-white/5 transition-colors w-full"
          >
            <div className="flex items-center gap-2">
              <Network size={15} className="text-cyan-400" />
              <span className="text-xs font-black uppercase tracking-wider text-cyan-300">DAG Rules</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-gray-400">{disassembledParts.length}/{totalParts}</span>
              {dagOpen ? <ChevronDown size={13} className="text-gray-400" /> : <ChevronRight size={13} className="text-gray-400" />}
            </div>
          </button>

          {dagOpen && (
            <div className="flex-1 overflow-y-auto p-2 space-y-1 min-h-0">
              {dag?.optimalSequence.map((meshName, idx) => {
                const rule = dag.rules[meshName];
                const isDisassembled = disassembledParts.includes(meshName);
                const { allowed, unresolvedBlockers } = checkDisassemblyRule(currentMachineId, meshName, disassembledParts);
                const isSelected = selectedPartMesh === meshName;

                return (
                  <div
                    key={meshName}
                    onClick={() => selectPart(isSelected ? null : meshName)}
                    className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                      isDisassembled
                        ? "bg-white/[0.015] border-white/5 text-gray-500"
                        : isSelected
                        ? "bg-amber-500/15 border-amber-400/60 text-amber-200 shadow-md shadow-amber-500/10"
                        : allowed
                        ? "bg-emerald-500/10 border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/20"
                        : "bg-white/[0.03] border-white/5 text-gray-400 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="flex items-center gap-1.5 font-semibold truncate flex-1 mr-2">
                        <span className="text-[9px] font-mono text-gray-500 w-4 flex-shrink-0">{idx + 1}.</span>
                        {isDisassembled ? (
                          <CheckCircle2 size={12} className="text-gray-500 flex-shrink-0" />
                        ) : allowed ? (
                          <Unlock size={12} className="text-emerald-400 flex-shrink-0" />
                        ) : (
                          <Lock size={12} className="text-amber-500 flex-shrink-0" />
                        )}
                        <span className="truncate text-[11px]">{rule?.displayName || meshName}</span>
                      </div>
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold flex-shrink-0 ${
                        isDisassembled
                          ? "bg-gray-800 text-gray-500"
                          : allowed
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}>
                        {isDisassembled ? "DONE" : allowed ? "READY" : "LOCKED"}
                      </span>
                    </div>

                    {!isDisassembled && !allowed && unresolvedBlockers.length > 0 && (
                      <div className="text-[10px] font-mono text-amber-400/80 bg-amber-950/40 px-2 py-1 rounded border border-amber-500/20 mt-1">
                        Blocked by: {unresolvedBlockers.map(b => dag.rules[b]?.displayName || b).join(", ")}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Complete Banner */}
          {isComplete && (
            <div className="m-2 p-3 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/50 text-center space-y-1">
              <div className="text-xs font-bold text-emerald-300 flex items-center justify-center gap-1.5">
                <Sparkles size={14} />
                <span>Full Disassembly Complete!</span>
              </div>
              <div className="text-[10px] text-gray-300 font-mono">
                Score: {score} pts · Errors: {errorCount} · Accuracy: {Math.round(((totalParts * 100) / Math.max(totalParts * 100 + errorCount * 20, 1)) * 100)}%
              </div>
              <button onClick={resetDisassembly}
                className="mt-1 w-full py-1.5 px-3 rounded-lg text-[11px] font-bold bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/40 transition-all">
                Reassemble Machine
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="px-3 py-2 border-t border-white/5 text-[10px] font-mono text-gray-500 bg-[#090b10]">
            {metadata.totalTriangles.toLocaleString()} tris · {metadata.difficulty}
          </div>
        </div>

        {/* Disassembly History Log */}
        <div className="bg-[#0d1017]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl text-white overflow-hidden">
          <button
            onClick={() => setHistoryOpen(p => !p)}
            className="flex items-center justify-between p-3 w-full hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-2">
              <ListOrdered size={14} className="text-purple-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">Step Log</span>
              {undoStack.length > 0 && (
                <span className="text-[9px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded border border-purple-500/30 font-mono">
                  {undoStack.length}
                </span>
              )}
            </div>
            {historyOpen ? <ChevronDown size={13} className="text-gray-400" /> : <ChevronRight size={13} className="text-gray-400" />}
          </button>

          {historyOpen && undoStack.length > 0 && (
            <div className="px-2 pb-2 max-h-40 overflow-y-auto space-y-1">
              {[...undoStack].reverse().map((meshName, i) => {
                const rule = dag?.rules[meshName];
                const stepNum = undoStack.length - i;
                return (
                  <div key={`${meshName}-${i}`} className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-[10px]">
                    <span className="text-gray-500 font-mono w-5 text-right flex-shrink-0">{stepNum}.</span>
                    <CheckCircle2 size={11} className="text-emerald-400 flex-shrink-0" />
                    <span className="text-gray-300 truncate">{rule?.displayName || meshName}</span>
                    <span className="ml-auto text-[9px] text-emerald-400 font-mono flex-shrink-0">+100</span>
                  </div>
                );
              })}
            </div>
          )}
          {historyOpen && undoStack.length === 0 && (
            <div className="px-3 pb-3 text-[10px] text-gray-500 font-mono">No steps yet.</div>
          )}

          {/* Redo queue */}
          {historyOpen && redoStack.length > 0 && (
            <div className="px-2 pb-2 mt-1 space-y-1 border-t border-white/5 pt-1">
              <div className="text-[9px] text-gray-500 font-mono px-1 mb-1">Redo queue:</div>
              {[...redoStack].reverse().map((meshName, i) => {
                const rule = dag?.rules[meshName];
                return (
                  <div key={`redo-${meshName}-${i}`} className="flex items-center gap-2 px-2 py-1 rounded-lg bg-purple-500/5 border border-purple-500/20 text-[10px] opacity-70">
                    <Redo2 size={10} className="text-purple-400 flex-shrink-0" />
                    <span className="text-gray-400 truncate">{rule?.displayName || meshName}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ── Right: Selected Part Extraction Card ── */}
      {selectedRule && !isSelectedDisassembled && (
        <div className="absolute right-4 top-24 w-80 bg-[#0d1017]/95 backdrop-blur-xl border border-cyan-500/40 rounded-2xl p-4 shadow-2xl text-white z-20 animate-in fade-in slide-in-from-right-6 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3">
            <div>
              <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">Target Component</div>
              <h3 className="text-sm font-bold text-white leading-tight">{selectedRule.displayName}</h3>
              <div className="text-[10px] font-mono text-gray-500">{selectedRule.meshName}</div>
            </div>
            <button onClick={() => selectPart(null)} className="p-1 rounded text-gray-400 hover:text-white">
              <X size={14} />
            </button>
          </div>

          <div className="space-y-2 text-xs mb-3">
            {/* Tool */}
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <div className="text-[10px] text-gray-400 font-mono mb-0.5">Required Tool</div>
              <div className="font-semibold text-cyan-300 flex items-center gap-1.5">
                <Wrench size={12} />
                <span>{selectedRule.toolRequired}</span>
              </div>
            </div>

            {/* Procedure */}
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <div className="text-[10px] text-gray-400 font-mono mb-0.5">Extraction Procedure</div>
              <p className="text-[11px] text-gray-300 leading-snug">{selectedRule.hint}</p>
            </div>

            {/* Extraction vector display */}
            <div className="px-2 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-between font-mono text-[10px]">
              <span className="text-gray-400">Extraction Vector</span>
              <span className="text-cyan-400">
                [{selectedRule.extractionVector.map(v => v.toFixed(1)).join(", ")}] m
              </span>
            </div>

            {/* Blockers / clearance */}
            {selectedStatus?.allowed ? (
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-[11px] flex items-center gap-1.5 font-semibold">
                <Unlock size={13} />
                <span>All blockers cleared — ready for extraction!</span>
              </div>
            ) : (
              <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-300 text-[11px] space-y-1">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Lock size={13} />
                  <span>Blocked — cannot extract yet</span>
                </div>
                <div className="text-[10px] text-amber-200/80 font-mono">
                  Remove first: {selectedStatus?.unresolvedBlockers.map(b => dag?.rules[b]?.displayName || b).join(" → ")}
                </div>
              </div>
            )}
          </div>

          {/* Action button */}
          <button
            onClick={() => attemptDisassemblePart(selectedRule.meshName)}
            disabled={!selectedStatus?.allowed}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              selectedStatus?.allowed
                ? "bg-gradient-to-r from-cyan-400 to-teal-400 text-black shadow-lg shadow-cyan-400/20 hover:brightness-110 active:scale-95"
                : "bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5"
            }`}
          >
            <Play size={13} fill={selectedStatus?.allowed ? "currentColor" : "none"} />
            <span>Disassemble &amp; Move to Tray</span>
            {selectedStatus?.allowed && <span className="text-[10px] opacity-70 ml-1">[Space]</span>}
          </button>
        </div>
      )}

      {/* ── DAG Violation Toast ── */}
      {errorNotice && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 max-w-md w-full bg-red-950/95 border border-red-500/70 rounded-2xl p-4 shadow-2xl text-white z-40 flex items-start gap-3 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <AlertTriangle size={20} className="text-red-400 flex-shrink-0 mt-0.5 animate-pulse" />
          <div className="flex-1">
            <div className="text-xs font-bold text-red-200 uppercase tracking-wider mb-0.5">
              ⚠ Mechanical Constraint Violation — DAG Rule Blocked
            </div>
            <div className="text-xs text-red-100/90 leading-relaxed">{errorNotice.message}</div>
            <div className="text-[10px] text-red-300/70 font-mono mt-1">-20 pts penalty</div>
          </div>
          <button onClick={clearErrorNotice} className="p-1 text-red-300 hover:text-white transition-colors flex-shrink-0">
            <X size={15} />
          </button>
        </div>
      )}

      {/* ── Next-Step Hint Banner ── */}
      {hintMessage && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-lg w-full bg-emerald-950/95 border border-emerald-400/60 rounded-2xl p-3.5 shadow-2xl text-white z-30 flex items-center justify-between gap-3 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center gap-2.5">
            <Lightbulb size={18} className="text-emerald-400 flex-shrink-0 animate-pulse" />
            <div className="text-xs text-emerald-100 leading-snug">{hintMessage}</div>
          </div>
          <button onClick={clearHint} className="p-1 text-emerald-300 hover:text-white transition-colors flex-shrink-0">
            <X size={15} />
          </button>
        </div>
      )}

      {/* ── Keyboard Shortcut Modal ── */}
      {showHotkeys && (
        <div className="absolute bottom-20 right-4 w-72 bg-[#0d1017]/95 backdrop-blur-xl border border-purple-500/40 rounded-2xl p-4 shadow-2xl z-40 text-white animate-in fade-in duration-150">
          <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3">
            <div className="flex items-center gap-2">
              <Keyboard size={14} className="text-purple-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">Hotkeys</span>
            </div>
            <button onClick={() => setShowHotkeys(false)} className="p-1 text-gray-400 hover:text-white rounded">
              <X size={13} />
            </button>
          </div>
          <div className="space-y-2 text-xs font-mono">
            {[
              ["Ctrl+Z", "Undo last step"],
              ["Ctrl+Y", "Redo step"],
              ["Space", "Disassemble selected"],
              ["H", "Show hint"],
              ["N", "Auto next step"],
              ["R", "Reset assembly"],
              ["Esc", "Deselect / close"],
              ["?", "Toggle this panel"],
            ].map(([key, desc]) => (
              <div key={key} className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-purple-300 bg-purple-500/10 px-1.5 py-0.5 rounded border border-purple-500/20">{key}</span>
                <span className="text-gray-300 font-sans">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
