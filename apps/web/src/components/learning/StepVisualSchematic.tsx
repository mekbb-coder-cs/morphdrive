import React, { useState } from "react";
import { TutorialStep } from "../../data/learningData";
import { useInspectionStore } from "../../stores/useInspectionStore";
import { useGameStore } from "../../stores/useGameStore";
import {
  Eye,
  Crosshair,
  Layers,
  Sparkles,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  Maximize2,
} from "lucide-react";

interface Props {
  machineId: string;
  step: TutorialStep;
}

interface CalloutAnnotation {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "CRITICAL" | "MEASURE" | "FASTENER" | "INSPECT";
  detail: string;
}

export const StepVisualSchematic: React.FC<Props> = ({ machineId, step }) => {
  const { setMachineId: setInspectMachineId, selectPart } = useInspectionStore();
  const { setView } = useGameStore();

  const [activeCallout, setActiveCallout] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"blueprint" | "xray">("blueprint");

  // Handle jump to 3D inspection
  const handleInspect = () => {
    setInspectMachineId(machineId);
    selectPart(step.targetMeshName);
    setView("INSPECT");
  };

  // Generate dynamic callouts based on step
  const getCallouts = (): CalloutAnnotation[] => {
    switch (step.targetMeshName) {
      case "RetractActuator":
        return [
          {
            id: "c1",
            label: "Trunnion Pivot Lug",
            x: 20,
            y: 40,
            type: "FASTENER",
            detail: "High-shear ground pin attachment. Check radial play < 0.005 in.",
          },
          {
            id: "c2",
            label: "3,000 PSI Pressure Port",
            x: 50,
            y: 28,
            type: "CRITICAL",
            detail: "Hydraulic isolate: verify 0 PSI prior to line separation.",
          },
          {
            id: "c3",
            label: "Cylinder Barrel Seal",
            x: 75,
            y: 50,
            type: "INSPECT",
            detail: "Hard chromium rod surface: verify absence of score marks.",
          },
        ];
      case "Tire_Left":
      case "Tire_Right":
        return [
          {
            id: "c1",
            label: "Nitrogen Charging Valve",
            x: 28,
            y: 35,
            type: "CRITICAL",
            detail: "180-220 PSI operating charge. Deflate completely prior to nut removal.",
          },
          {
            id: "c2",
            label: "45mm Retaining Spindle Locknut",
            x: 50,
            y: 50,
            type: "FASTENER",
            detail: "Torque spec: 350 Nm + cotter pin safety lockwire.",
          },
          {
            id: "c3",
            label: "Fusible Overheat Plug",
            x: 70,
            y: 65,
            type: "INSPECT",
            detail: "Thermal core melts at 177°C (350°F) to prevent tire burst.",
          },
        ];
      case "WheelAxle":
        return [
          {
            id: "c1",
            label: "Inner Fillet Transition",
            x: 32,
            y: 48,
            type: "MEASURE",
            detail: "Eddy-current scan zone for subsurface cyclic bending micro-cracks.",
          },
          {
            id: "c2",
            label: "Bearing Landing Journal",
            x: 65,
            y: 50,
            type: "INSPECT",
            detail: "Ti-10V-2Fe-3Al finish: verify runout < 0.002 in (0.05 mm).",
          },
        ];
      case "LowerTorqueLink":
      case "UpperTorqueLink":
        return [
          {
            id: "c1",
            label: "Apex Scissor Hinge Pin",
            x: 50,
            y: 32,
            type: "FASTENER",
            detail: "Center pivot connecting upper/lower scissor arms. Play < 0.004 in.",
          },
          {
            id: "c2",
            label: "Aluminum-Bronze Bushing",
            x: 50,
            y: 58,
            type: "MEASURE",
            detail: "Al-Bronze bearing insert: lubricated via MIL-PRF-81322 grease zerk.",
          },
        ];
      case "OleoPiston":
        return [
          {
            id: "c1",
            label: "Tapered Metering Pin Orifice",
            x: 35,
            y: 45,
            type: "MEASURE",
            detail: "Variable hydraulic resistance orifice area during touchdown compression.",
          },
          {
            id: "c2",
            label: "Upper Nitrogen Gas Dome",
            x: 70,
            y: 25,
            type: "CRITICAL",
            detail: "Lethal pressure hazard: verify complete bleed before gland nut removal.",
          },
          {
            id: "c3",
            label: "Dynamic Chevron Seal Stack",
            x: 65,
            y: 65,
            type: "INSPECT",
            detail: "PTFE backup rings + elastomeric chevron seals prevent hydraulic bypass.",
          },
        ];
      case "CombustorLiner":
        return [
          {
            id: "c1",
            label: "Swirler Nozzle Inlets",
            x: 25,
            y: 38,
            type: "FASTENER",
            detail: "Primary air swirlers creating toroidal recirculation flame front.",
          },
          {
            id: "c2",
            label: "Thermal Barrier Coating (TBC)",
            x: 55,
            y: 48,
            type: "INSPECT",
            detail: "Yttria-stabilized zirconia layer: spalling limit < 0.25 sq in.",
          },
          {
            id: "c3",
            label: "Effusion Film Cooling Holes",
            x: 75,
            y: 60,
            type: "MEASURE",
            detail: "Micro laser-drilled cooling boundary layer film passages.",
          },
        ];
      case "TurbineCasing":
        return [
          {
            id: "c1",
            label: "Containment Armor Ring",
            x: 35,
            y: 30,
            type: "CRITICAL",
            detail: "FAA 14 CFR § 33.19 blade containment: 40 kJ impact dissipation.",
          },
          {
            id: "c2",
            label: "Abradable Honeycomb Shroud",
            x: 65,
            y: 50,
            type: "MEASURE",
            detail: "Zero-clearance abradable seal worn during initial engine run-in.",
          },
        ];
      case "TurbineRotor":
        return [
          {
            id: "c1",
            label: "Fir-Tree Root Retention Slots",
            x: 48,
            y: 32,
            type: "FASTENER",
            detail: "Triple-lobe fir-tree broached slots distribute centrifugal hoop stresses.",
          },
          {
            id: "c2",
            label: "Inconel 718 Forged Web",
            x: 52,
            y: 65,
            type: "INSPECT",
            detail: "Fluorescent penetrant inspection (FPI) for sub-millimeter disk fatigue.",
          },
        ];
      case "TurbineBlade_01":
      case "TurbineBlade_02":
        return [
          {
            id: "c1",
            label: "Single-Crystal CMSX-4 Aerofoil",
            x: 50,
            y: 28,
            type: "INSPECT",
            detail: "Directionally solidified single-crystal eliminating grain boundary creep.",
          },
          {
            id: "c2",
            label: "Internal Serpentine Cooling Passages",
            x: 38,
            y: 52,
            type: "MEASURE",
            detail: "Compressor bleed air passages keeping metal 150°C below gas stream.",
          },
          {
            id: "c3",
            label: "Fir-Tree Lobe Contact Faces",
            x: 68,
            y: 72,
            type: "FASTENER",
            detail: "Interlocking broached lobes transmitting 25,000 g's centrifugal tension.",
          },
        ];
      default:
        return [
          {
            id: "c1",
            label: step.calloutBadge,
            x: 50,
            y: 50,
            type: "INSPECT",
            detail: `Inspection and teardown focus: ${step.partDisplayName}.`,
          },
        ];
    }
  };

  const callouts = getCallouts();
  const selectedCallout = callouts.find((c) => c.id === activeCallout);

  return (
    <div className="rounded-2xl bg-[#080b13]/90 border border-white/10 overflow-hidden shadow-2xl flex flex-col">
      {/* Top Diagram Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0e121e] border-b border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-cyan-500/20 text-cyan-300">
            <Crosshair size={13} />
          </div>
          <span className="font-mono font-bold text-white tracking-wide">
            TECHNICAL SCHEMATIC • {step.calloutBadge}
          </span>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-1.5 py-0.2 rounded border border-cyan-500/30">
            CAD/AERO BLUEPRINT
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-black/40 p-0.5 rounded-lg border border-white/10">
            <button
              onClick={() => setViewMode("blueprint")}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all ${
                viewMode === "blueprint"
                  ? "bg-cyan-500/30 text-cyan-200 font-bold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Blueprint
            </button>
            <button
              onClick={() => setViewMode("xray")}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all ${
                viewMode === "xray"
                  ? "bg-purple-500/30 text-purple-200 font-bold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              X-Ray Cutaway
            </button>
          </div>

          {/* Jump to 3D Lab */}
          <button
            onClick={handleInspect}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 transition-all shadow-sm"
            title="Inspect this component in 3D Lab"
          >
            <Eye size={12} />
            <span>3D View</span>
          </button>
        </div>
      </div>

      {/* Schematic SVG Viewport */}
      <div className="relative w-full h-64 sm:h-72 bg-[#05070d] overflow-hidden flex items-center justify-center select-none group">
        {/* CAD Grid Lines */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, #00f2fe 1px, transparent 1px),
              linear-gradient(to bottom, #00f2fe 1px, transparent 1px)
            `,
            backgroundSize: "28px 28px",
          }}
        />

        {/* Outer Circular Turntable / Reticle */}
        <svg
          viewBox="0 0 400 240"
          className="w-full h-full max-h-72 pointer-events-none transition-all duration-300"
        >
          <defs>
            <linearGradient id="blueprintGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#4facfe" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="xrayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d946ef" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
            </linearGradient>
            <pattern id="diagHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#00f2fe" strokeWidth="0.75" opacity="0.3" />
            </pattern>
          </defs>

          {/* Coordinate Crosshairs */}
          <line x1="20" y1="120" x2="380" y2="120" stroke="#00f2fe" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.25" />
          <line x1="200" y1="15" x2="200" y2="225" stroke="#00f2fe" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.25" />
          <circle cx="200" cy="120" r="85" stroke="#00f2fe" strokeWidth="0.5" strokeDasharray="3 3" fill="none" opacity="0.2" />

          {/* Assembly Wireframe Vectors based on Component */}
          {step.targetMeshName.includes("Actuator") && (
            <g transform="translate(110, 60)" stroke={viewMode === "xray" ? "#c084fc" : "#38bdf8"} fill="none" strokeWidth="1.5">
              <rect x="0" y="20" width="130" height="40" rx="6" fill={viewMode === "xray" ? "url(#diagHatch)" : "#0c1524"} opacity="0.8" />
              <rect x="130" y="28" width="55" height="24" rx="2" fill="#1e293b" />
              <circle cx="10" cy="40" r="6" fill="#0284c7" />
              <circle cx="180" cy="40" r="6" fill="#0284c7" />
              <line x1="30" y1="10" x2="30" y2="20" stroke="#38bdf8" strokeWidth="2" />
              <line x1="100" y1="10" x2="100" y2="20" stroke="#38bdf8" strokeWidth="2" />
            </g>
          )}

          {step.targetMeshName.includes("Tire") && (
            <g transform="translate(100, 30)" stroke={viewMode === "xray" ? "#c084fc" : "#38bdf8"} fill="none" strokeWidth="1.5">
              <ellipse cx="60" cy="80" rx="35" ry="70" fill={viewMode === "xray" ? "url(#diagHatch)" : "#0c1524"} />
              <ellipse cx="140" cy="80" rx="35" ry="70" fill={viewMode === "xray" ? "url(#diagHatch)" : "#0c1524"} />
              <rect x="60" y="70" width="80" height="20" rx="4" fill="#1e293b" />
              <circle cx="100" cy="80" r="10" fill="#0284c7" />
            </g>
          )}

          {step.targetMeshName.includes("Axle") && (
            <g transform="translate(70, 85)" stroke={viewMode === "xray" ? "#c084fc" : "#38bdf8"} fill="none" strokeWidth="1.5">
              <rect x="0" y="10" width="260" height="30" rx="4" fill={viewMode === "xray" ? "url(#diagHatch)" : "#0c1524"} />
              <line x1="40" y1="5" x2="40" y2="45" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="220" y1="5" x2="220" y2="45" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx="130" cy="25" r="8" fill="#0284c7" />
            </g>
          )}

          {step.targetMeshName.includes("TorqueLink") && (
            <g transform="translate(130, 40)" stroke={viewMode === "xray" ? "#c084fc" : "#38bdf8"} fill="none" strokeWidth="1.5">
              <line x1="20" y1="20" x2="70" y2="80" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
              <line x1="70" y1="80" x2="20" y2="140" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
              <circle cx="20" cy="20" r="8" fill="#0284c7" />
              <circle cx="70" cy="80" r="10" fill="#38bdf8" />
              <circle cx="20" cy="140" r="8" fill="#0284c7" />
            </g>
          )}

          {step.targetMeshName.includes("Oleo") && (
            <g transform="translate(150, 25)" stroke={viewMode === "xray" ? "#c084fc" : "#38bdf8"} fill="none" strokeWidth="1.5">
              <rect x="25" y="0" width="50" height="90" rx="4" fill={viewMode === "xray" ? "url(#diagHatch)" : "#0c1524"} />
              <rect x="35" y="70" width="30" height="110" rx="2" fill="#1e293b" />
              <line x1="50" y1="20" x2="50" y2="120" stroke="#0284c7" strokeWidth="3" strokeDasharray="6 3" />
            </g>
          )}

          {step.targetMeshName.includes("Combustor") && (
            <g transform="translate(100, 45)" stroke={viewMode === "xray" ? "#c084fc" : "#38bdf8"} fill="none" strokeWidth="1.5">
              <path d="M 10 30 Q 100 10 190 30 L 175 100 Q 100 80 25 100 Z" fill={viewMode === "xray" ? "url(#diagHatch)" : "#0c1524"} />
              <circle cx="50" cy="55" r="5" fill="#f59e0b" />
              <circle cx="100" cy="45" r="5" fill="#f59e0b" />
              <circle cx="150" cy="55" r="5" fill="#f59e0b" />
            </g>
          )}

          {step.targetMeshName.includes("Turbine") && !step.targetMeshName.includes("Combustor") && (
            <g transform="translate(120, 30)" stroke={viewMode === "xray" ? "#c084fc" : "#38bdf8"} fill="none" strokeWidth="1.5">
              <circle cx="80" cy="80" r="70" fill={viewMode === "xray" ? "url(#diagHatch)" : "#0c1524"} />
              <circle cx="80" cy="80" r="30" fill="#1e293b" />
              <line x1="80" y1="10" x2="80" y2="40" stroke="#38bdf8" strokeWidth="3" />
              <line x1="80" y1="120" x2="80" y2="150" stroke="#38bdf8" strokeWidth="3" />
              <line x1="10" y1="80" x2="40" y2="80" stroke="#38bdf8" strokeWidth="3" />
              <line x1="120" y1="80" x2="150" y2="80" stroke="#38bdf8" strokeWidth="3" />
            </g>
          )}

          {/* Dimension Stamps */}
          <g fontSize="8" fill="#00f2fe" fontFamily="monospace" opacity="0.5">
            <text x="25" y="215">REF: AIRFRAME DATUM LINE 0.00</text>
            <text x="260" y="215">TOLERANCE ±0.002 IN</text>
          </g>
        </svg>

        {/* Dynamic Interactive Callout Pins */}
        <div className="absolute inset-0 pointer-events-auto">
          {callouts.map((c) => {
            const isSelected = activeCallout === c.id;

            let colorClasses =
              c.type === "CRITICAL"
                ? "bg-red-500 border-red-300 text-white shadow-red-500/50"
                : c.type === "FASTENER"
                ? "bg-cyan-500 border-cyan-300 text-black shadow-cyan-500/50"
                : c.type === "MEASURE"
                ? "bg-teal-500 border-teal-300 text-black shadow-teal-500/50"
                : "bg-amber-500 border-amber-300 text-black shadow-amber-500/50";

            return (
              <div
                key={c.id}
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group/pin"
                onClick={() => setActiveCallout(isSelected ? null : c.id)}
              >
                {/* Pulse Ring */}
                <div
                  className={`absolute -inset-2 rounded-full animate-ping opacity-60 ${
                    c.type === "CRITICAL" ? "bg-red-400" : "bg-cyan-400"
                  }`}
                />

                {/* Pin Badge */}
                <div
                  className={`relative px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold flex items-center gap-1 shadow-lg transition-transform hover:scale-110 active:scale-95 ${colorClasses}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>{c.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Callout Detail Card */}
      {selectedCallout ? (
        <div className="p-3.5 bg-gradient-to-r from-cyan-950/40 via-[#0e121e] to-cyan-950/20 border-t border-cyan-500/30 flex items-center justify-between text-xs animate-in fade-in duration-150">
          <div className="flex items-center gap-2.5">
            <div
              className={`p-1.5 rounded-lg ${
                selectedCallout.type === "CRITICAL"
                  ? "bg-red-500/20 text-red-400 border border-red-500/40"
                  : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
              }`}
            >
              {selectedCallout.type === "CRITICAL" ? (
                <AlertTriangle size={15} />
              ) : (
                <Crosshair size={15} />
              )}
            </div>
            <div>
              <div className="font-bold text-white flex items-center gap-2">
                <span>{selectedCallout.label}</span>
                <span className="text-[9px] font-mono px-1 rounded bg-white/10 text-gray-300">
                  {selectedCallout.type}
                </span>
              </div>
              <div className="text-[11px] text-gray-300 leading-snug">
                {selectedCallout.detail}
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveCallout(null)}
            className="text-[10px] font-mono text-gray-400 hover:text-white px-2 py-1 rounded bg-white/5 border border-white/10"
          >
            Close
          </button>
        </div>
      ) : (
        <div className="px-4 py-2 bg-[#0c101a] border-t border-white/5 text-[11px] font-mono text-gray-400 flex items-center justify-between">
          <span>Click any callout pin on the schematic to inspect mechanical tolerances &amp; hazard limits.</span>
          <span className="text-cyan-400 font-bold">{callouts.length} Callout Points</span>
        </div>
      )}
    </div>
  );
};
