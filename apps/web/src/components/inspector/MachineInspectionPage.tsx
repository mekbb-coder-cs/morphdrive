import React, { useEffect, useState } from "react";
import { useInspectionStore } from "../../stores/useInspectionStore";
import { MACHINES_DATA, getMachineById } from "../../data/machinesData";
import { MachineSelectorHeader } from "./MachineSelectorHeader";
import { CadFeatureTree } from "./CadFeatureTree";
import { MachineInspectorCanvas } from "./MachineInspectorCanvas";
import { PartInfoPanel } from "./PartInfoPanel";
import { InspectionToolbar } from "./InspectionToolbar";
import { Ruler, Info, Keyboard, X } from "lucide-react";

export const MachineInspectionPage: React.FC = () => {
  const {
    currentMachineId,
    setMachineId,
    sidebarOpen,
    measurementActive,
    measurementPoints,
    setMeasurementActive,
    clearMeasurement,
    selectPart,
    selectedPartMesh,
    isolatedPart,
    setIsolatedPart,
    togglePartVisibility,
    setRenderMode,
    resetCamera,
    explodedProgress,
    setExplodedProgress,
  } = useInspectionStore();

  const [showShortcuts, setShowShortcuts] = useState(false);
  const metadata = getMachineById(currentMachineId);

  // Sync machine selection with URL query param for direct deep linking
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const machineParam = params.get("machine");
    if (machineParam && MACHINES_DATA[machineParam] && machineParam !== currentMachineId) {
      setMachineId(machineParam);
    }
  }, [setMachineId, currentMachineId]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("machine") !== currentMachineId) {
      url.searchParams.set("machine", currentMachineId);
      window.history.replaceState({}, "", url.toString());
    }
  }, [currentMachineId]);

  // CAD Workstation Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case "Escape":
          if (measurementActive) {
            setMeasurementActive(false);
            clearMeasurement();
          } else if (selectedPartMesh) {
            selectPart(null);
          } else if (isolatedPart) {
            setIsolatedPart(null);
          }
          setShowShortcuts(false);
          break;
        case "1":
          setRenderMode("SHADED");
          break;
        case "2":
          setRenderMode("WIREFRAME");
          break;
        case "3":
          setRenderMode("XRAY");
          break;
        case "m":
        case "M":
          setMeasurementActive(!measurementActive);
          break;
        case "r":
        case "R":
          resetCamera();
          break;
        case "x":
        case "X":
          setExplodedProgress(explodedProgress > 0 ? 0 : 1);
          break;
        case "h":
        case "H":
          if (selectedPartMesh) {
            togglePartVisibility(selectedPartMesh);
            selectPart(null);
          }
          break;
        case "i":
        case "I":
          if (selectedPartMesh) {
            setIsolatedPart(isolatedPart === selectedPartMesh ? null : selectedPartMesh);
          }
          break;
        case "?":
          setShowShortcuts((prev) => !prev);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    measurementActive,
    selectedPartMesh,
    isolatedPart,
    explodedProgress,
    setMeasurementActive,
    clearMeasurement,
    selectPart,
    setIsolatedPart,
    togglePartVisibility,
    setRenderMode,
    resetCamera,
    setExplodedProgress,
  ]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#08090d] text-white flex flex-col select-none">
      {/* Top Header */}
      <MachineSelectorHeader metadata={metadata} />

      {/* Main Workspace */}
      <div className="relative flex-1 flex pt-16 overflow-hidden">
        {/* CAD Feature Tree Drawer */}
        {sidebarOpen && (
          <div className="relative z-10 h-full animate-in slide-in-from-left-6 duration-200">
            <CadFeatureTree metadata={metadata} />
          </div>
        )}

        {/* 3D Canvas Viewport */}
        <div className="relative flex-1 h-full">
          <MachineInspectorCanvas metadata={metadata} />

          {/* Measurement Caliper Guide HUD */}
          {measurementActive && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#0d1017]/95 border border-amber-400/60 rounded-xl px-4 py-2 shadow-2xl flex items-center gap-2.5 z-20 pointer-events-none">
              <Ruler size={16} className="text-amber-400 animate-pulse" />
              <div className="text-xs font-mono">
                {measurementPoints.length === 0 && (
                  <span className="text-amber-300">
                    Caliper Active: Click <strong className="text-white">Point A</strong> on any component mesh.
                  </span>
                )}
                {measurementPoints.length === 1 && (
                  <span className="text-cyan-300">
                    Point A placed! Click <strong className="text-white">Point B</strong> to measure distance.
                  </span>
                )}
                {measurementPoints.length === 2 && (
                  <span className="text-emerald-300">
                    Distance measured! Click on mesh to reset origin and measure new points.
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Keyboard Shortcuts Trigger Button */}
          <button
            onClick={() => setShowShortcuts((prev) => !prev)}
            className="absolute bottom-6 right-6 p-2 rounded-xl bg-[#0d1017]/80 hover:bg-[#121520] border border-white/10 text-gray-400 hover:text-white transition-all shadow-lg z-20 flex items-center gap-1.5 text-xs font-mono"
            title="CAD Workstation Hotkeys (?)"
          >
            <Keyboard size={15} className="text-cyan-400" />
            <span className="hidden sm:inline">Hotkeys</span>
          </button>

          {/* Keyboard Shortcuts Modal */}
          {showShortcuts && (
            <div className="absolute bottom-16 right-6 w-80 bg-[#0d1017]/95 backdrop-blur-xl border border-cyan-500/40 rounded-2xl p-4 shadow-2xl z-30 text-white animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3">
                <div className="flex items-center gap-2">
                  <Keyboard size={15} className="text-cyan-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    CAD Workstation Hotkeys
                  </span>
                </div>
                <button
                  onClick={() => setShowShortcuts(false)}
                  className="p-1 text-gray-400 hover:text-white rounded"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center py-1 border-b border-white/5">
                  <span className="text-gray-400">1 / 2 / 3</span>
                  <span className="text-cyan-300 font-sans">Shaded / Wireframe / X-Ray</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/5">
                  <span className="text-gray-400">M</span>
                  <span className="text-cyan-300 font-sans">Toggle Caliper Tool</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/5">
                  <span className="text-gray-400">X</span>
                  <span className="text-cyan-300 font-sans">Toggle Exploded View (0/100%)</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/5">
                  <span className="text-gray-400">H</span>
                  <span className="text-cyan-300 font-sans">Hide Selected Part</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/5">
                  <span className="text-gray-400">I</span>
                  <span className="text-cyan-300 font-sans">Isolate Selected Part</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/5">
                  <span className="text-gray-400">R</span>
                  <span className="text-cyan-300 font-sans">Reset Camera View</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-400">Esc</span>
                  <span className="text-cyan-300 font-sans">Deselect / Exit Caliper</span>
                </div>
              </div>
            </div>
          )}

          {/* Part Detailed Info Panel (Floating on right) */}
          <PartInfoPanel metadata={metadata} />

          {/* Bottom Floating Inspection Controls */}
          <InspectionToolbar />
        </div>
      </div>
    </div>
  );
};
