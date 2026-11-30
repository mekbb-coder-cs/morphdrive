import React from "react";
import { useLearningStore, LearningTab } from "../../stores/useLearningStore";
import { useGameStore } from "../../stores/useGameStore";
import { useInspectionStore } from "../../stores/useInspectionStore";
import { useDisassemblyStore } from "../../stores/useDisassemblyStore";
import { useReassemblyStore } from "../../stores/useReassemblyStore";
import { MACHINES_LIST, getMachineById } from "../../data/machinesData";
import { TutorialViewer } from "./TutorialViewer";
import { PartQuizEngine } from "./PartQuizEngine";
import { ComponentCardsViewer } from "./ComponentCardsViewer";
import { GlossaryViewer } from "./GlossaryViewer";
import { AircraftMaintenanceManual } from "./AircraftMaintenanceManual";
import { AIAssistantChat } from "./AIAssistantChat";
import {
  GraduationCap,
  BookOpen,
  HelpCircle,
  Layers,
  FileText,
  Bot,
  Eye,
  Wrench,
  PackagePlus,
  Car,
  ExternalLink,
  LayoutDashboard,
} from "lucide-react";

const TABS: { id: LearningTab; label: string; icon: React.ReactNode }[] = [
  { id: "tutorials", label: "Tutorials", icon: <BookOpen size={14} /> },
  { id: "quizzes", label: "Quizzes", icon: <HelpCircle size={14} /> },
  { id: "cards", label: "Component Cards", icon: <Layers size={14} /> },
  { id: "glossary", label: "Glossary", icon: <GraduationCap size={14} /> },
  { id: "maintenance", label: "Maintenance & Safety", icon: <FileText size={14} /> },
  { id: "assistant", label: "AI Mentor", icon: <Bot size={14} /> },
];

export const LearningPage: React.FC = () => {
  const { currentMachineId, setMachineId, activeTab, setActiveTab } = useLearningStore();
  const { setView } = useGameStore();

  const metadata = getMachineById(currentMachineId);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#06080d] text-white flex flex-col select-none">
      {/* ── Top Header ── */}
      <header className="h-16 bg-[#080b12]/90 backdrop-blur-xl border-b border-white/10 px-6 flex items-center justify-between z-30 select-none text-white flex-shrink-0">
        {/* Brand & Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-indigo-400/40 text-indigo-300 shadow-lg shadow-indigo-500/10">
              <GraduationCap size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-base tracking-wider bg-gradient-to-r from-indigo-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
                  MORPHDRIVE
                </span>
                <span className="text-[10px] font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.2 rounded font-bold">
                  LEARNING LAB
                </span>
              </div>
              <div className="text-[10px] text-gray-400 font-medium">
                Step-by-Step Lessons • Aerospace Quizzes • Component Cards • AI Mentor
              </div>
            </div>
          </div>

          <div className="h-6 w-px bg-white/10 hidden md:block" />

          {/* Machine Tabs */}
          <div className="hidden lg:flex items-center gap-1.5 bg-[#101420] p-1 rounded-xl border border-white/5">
            {MACHINES_LIST.map((m) => {
              const isActive = m.machineId === currentMachineId;
              return (
                <button
                  key={m.machineId}
                  onClick={() => setMachineId(m.machineId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "bg-indigo-500/20 border border-indigo-400/60 text-white shadow-md shadow-indigo-500/15"
                      : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <span>{m.name.split(" ")[0]}</span>
                  <span className="text-[10px] opacity-60 font-mono hidden xl:inline">
                    ({m.parts.length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Small Screen Machine Dropdown */}
        <div className="lg:hidden flex-1 max-w-[170px] mx-2">
          <select
            value={currentMachineId}
            onChange={(e) => setMachineId(e.target.value)}
            className="w-full bg-[#101420] border border-white/10 text-xs rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-indigo-400 font-mono"
          >
            {MACHINES_LIST.map((m) => (
              <option key={m.machineId} value={m.machineId}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* Mode Switcher Buttons */}
        <div className="flex items-center gap-2">
          {/* Inspect */}
          <button
            onClick={() => {
              useInspectionStore.getState().setMachineId(currentMachineId);
              setView("INSPECT");
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/20 hover:text-white transition-all shadow-sm"
          >
            <Eye size={14} />
            <span className="hidden sm:inline">Inspect</span>
          </button>

          {/* Disassembly */}
          <button
            onClick={() => {
              useDisassemblyStore.getState().setMachineId(currentMachineId);
              setView("DISASSEMBLE");
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/20 hover:text-white transition-all shadow-sm"
          >
            <Wrench size={14} />
            <span className="hidden sm:inline">Disassembly</span>
          </button>

          {/* Reassembly */}
          <button
            onClick={() => {
              useReassemblyStore.getState().setMachineId(currentMachineId);
              setView("REASSEMBLE");
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-teal-400/30 text-teal-300 hover:bg-teal-500/20 hover:text-white transition-all shadow-sm"
          >
            <PackagePlus size={14} />
            <span className="hidden sm:inline">Reassembly</span>
          </button>

          {/* Dashboards */}
          <button
            onClick={() => setView("DASHBOARD")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-purple-500/20 border border-purple-400/40 text-purple-300 hover:bg-purple-500/30 transition-all shadow-sm"
            title="Open Role-Based Dashboards & Analytics"
          >
            <LayoutDashboard size={14} />
            <span className="hidden sm:inline">Dashboards</span>
          </button>

          {/* Garage */}
          <button
            onClick={() => setView("GARAGE")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all"
          >
            <Car size={14} />
            <span className="hidden sm:inline">Garage</span>
          </button>

          {/* Prototype */}
          <a
            href="/prototype.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#121624] border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 hover:text-white transition-all shadow-sm"
          >
            <Layers size={14} />
            <span className="hidden md:inline">Prototype</span>
            <ExternalLink size={11} className="opacity-70" />
          </a>
        </div>
      </header>

      {/* ── Sub-Navigation Tabs ── */}
      <div className="h-12 bg-[#090c14]/95 border-b border-white/5 px-6 flex items-center justify-between z-20 flex-shrink-0">
        <div className="flex items-center gap-1 overflow-x-auto">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-indigo-500/20 text-indigo-300 border border-indigo-400/50 shadow-sm"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="text-[11px] font-mono text-gray-400 hidden md:block">
          {metadata.name} • {metadata.difficulty} Level
        </div>
      </div>

      {/* ── Main View Content ── */}
      <main className="relative flex-1 overflow-hidden">
        {activeTab === "tutorials" && <TutorialViewer />}
        {activeTab === "quizzes" && <PartQuizEngine />}
        {activeTab === "cards" && <ComponentCardsViewer />}
        {activeTab === "glossary" && <GlossaryViewer />}
        {activeTab === "maintenance" && <AircraftMaintenanceManual />}
        {activeTab === "assistant" && <AIAssistantChat />}
      </main>
    </div>
  );
};
