import React, { useState } from "react";
import { Sparkles, X, Hand, Keyboard, Compass, HelpCircle } from "lucide-react";
import { GameView } from "../../stores/useGameStore";

interface Props {
  currentView: GameView;
}

const STORAGE_KEY = "morphdrive_onboarding_dismissed";

export const OnboardingHints: React.FC<Props> = ({ currentView }) => {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_KEY) === "true";
  });

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, "true");
    }
  };

  const handleReopen = () => {
    setDismissed(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  if (dismissed) {
    return (
      <button
        onClick={handleReopen}
        aria-label="Show onboarding tips and touch/keyboard controls"
        className="fixed bottom-4 left-4 z-40 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0e121e]/90 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 text-[11px] font-mono shadow-lg backdrop-blur-md transition-all"
      >
        <HelpCircle size={13} />
        <span>Guide &amp; Controls</span>
      </button>
    );
  }

  return (
    <aside
      role="region"
      aria-label="MorphDrive Quick Onboarding Guide"
      className="fixed bottom-4 left-4 z-40 max-w-sm w-[calc(100vw-2rem)] rounded-2xl bg-[#0d111d]/95 border border-cyan-500/40 backdrop-blur-xl p-4 shadow-2xl shadow-cyan-500/10 text-white"
    >
      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-white/10">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
          <Sparkles size={14} />
          <span>Quick Start • {currentView} Mode</span>
        </div>
        <button
          onClick={handleDismiss}
          aria-label="Dismiss onboarding hints"
          className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      <div className="space-y-2 text-[11px] text-gray-300 leading-relaxed">
        <div className="flex items-start gap-2">
          <Hand size={14} className="text-teal-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Mouse &amp; Tablet Touch:</strong> Drag / 1-finger swipe to orbit 360°, right-drag / 2-finger drag to pan, scroll / pinch to zoom.
          </span>
        </div>
        <div className="flex items-start gap-2">
          <Keyboard size={14} className="text-indigo-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Keyboard:</strong> Press <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono text-[10px]">1</kbd> <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono text-[10px]">2</kbd> <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono text-[10px]">3</kbd> for Shaded/Wire/X-Ray, <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono text-[10px]">X</kbd> to explode, <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono text-[10px]">R</kbd> to reset view.
          </span>
        </div>
        <div className="flex items-start gap-2">
          <Compass size={14} className="text-purple-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Workflow:</strong> Switch between <em>Inspect 3D</em>, <em>Disassembly</em>, <em>Reassembly</em>, <em>Learning Lab</em>, and <em>Dashboards</em> from the top bar.
          </span>
        </div>
      </div>
    </aside>
  );
};
