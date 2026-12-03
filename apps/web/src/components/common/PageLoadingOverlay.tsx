import React from "react";
import { Cpu } from "lucide-react";

interface Props {
  label?: string;
}

export const PageLoadingOverlay: React.FC<Props> = ({ label = "Loading MorphDrive Module..." }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="w-screen h-screen bg-[#06080d] text-white flex flex-col items-center justify-center p-6 select-none"
    >
      <div className="relative w-16 h-16 flex items-center justify-center mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
        <Cpu className="text-cyan-400 animate-pulse" size={26} />
      </div>
      <div className="text-sm font-black tracking-wider uppercase bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
        MorphDrive
      </div>
      <div className="text-xs font-mono text-gray-400 mt-1">{label}</div>
    </div>
  );
};
