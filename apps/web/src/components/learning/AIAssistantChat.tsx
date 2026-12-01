import React, { useState, useRef, useEffect } from "react";
import { useLearningStore, ChatMessage } from "../../stores/useLearningStore";
import { getMachineById } from "../../data/machinesData";
import {
  Send,
  Bot,
  User,
  Sparkles,
  Key,
  Trash2,
  Cpu,
  CornerDownLeft,
  Settings,
  HelpCircle,
} from "lucide-react";

const SUGGESTED_PROMPTS: Record<string, string[]> = {
  "landing-gear-strut": [
    "Explain the nitrogen/oil kinetic energy dissipation mechanism during a 10 ft/s sink rate touchdown.",
    "Why is 300M ultra-high-strength steel selected over titanium for the outer cylinder?",
    "What are the FAA torque limits and safety checks for the scissor apex bolt?",
    "What occurs if the oleo dynamic chevron seal fails in flight?",
  ],
  "turbine-stage": [
    "Why are turbine blades cast with single-crystal microstructures rather than polycrystals?",
    "Explain how fir-tree root geometry prevents blade ejection at 15,000 RPM.",
    "What are the acceptable limits for thermal barrier coating spalling during borescopy?",
    "Describe the convergent nozzle gas acceleration across the stator vane ring.",
  ],
  "single-cylinder-engine": [
    "Why must cylinder head studs be torqued in a criss-cross spiral sequence?",
    "What causes carbon glaze versus tan coloration on spark plug electrodes?",
    "Explain how piston ring end gaps prevent ring butt-binding at operating temperature.",
  ],
  "gearbox": [
    "How does a synchromesh baulk ring achieve speed synchronization before dog engagement?",
    "Why do helical gears generate axial thrust loads on the casing?",
    "What failure symptoms indicate worn selector fork pads?",
  ],
};

export const AIAssistantChat: React.FC = () => {
  const {
    currentMachineId,
    messages,
    isAssistantThinking,
    customApiKey,
    aiProvider,
    sendMessage,
    setCustomApiKey,
    setAiProvider,
    clearChat,
  } = useLearningStore();

  const [input, setInput] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(customApiKey);

  const machine = getMachineById(currentMachineId);
  const prompts = SUGGESTED_PROMPTS[currentMachineId] || SUGGESTED_PROMPTS["landing-gear-strut"];

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAssistantThinking]);

  const handleSend = () => {
    if (!input.trim() || isAssistantThinking) return;
    sendMessage(input);
    setInput("");
  };

  const handleSaveApiKey = () => {
    setCustomApiKey(apiKeyInput.trim());
    setShowSettings(false);
  };

  return (
    <div className="h-full max-w-4xl mx-auto flex flex-col p-6 overflow-hidden">
      {/* Top Assistant Header */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl mb-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 border border-cyan-400/40 text-cyan-300 flex items-center justify-center shadow-lg shadow-cyan-500/10">
            <Bot size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white">MorphDrive AeroMentor</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                ACTIVE • {machine.name.split(" ")[0]} Context
              </span>
            </div>
            <div className="text-[11px] text-gray-400">
              Context-Aware Propulsion &amp; Mechanical Systems AI Specialist
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSettings((p) => !p)}
            className={`p-2 rounded-xl border text-xs transition-colors ${
              showSettings || customApiKey
                ? "bg-cyan-500/15 border-cyan-400/40 text-cyan-300"
                : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
            }`}
            title="Configure Gemini API Key"
          >
            <Settings size={15} />
          </button>
          <button
            onClick={clearChat}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-red-400 transition-colors"
            title="Clear Chat History"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Settings Modal Bar (API Key config) */}
      {showSettings && (
        <div className="p-4 rounded-2xl bg-[#121624]/95 border border-cyan-500/30 backdrop-blur-xl mb-4 shadow-2xl space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-300">
              <Key size={14} />
              <span>AI Provider &amp; API Key Configuration</span>
            </div>
            <span className="text-[10px] text-gray-400">
              (Optional: Leave blank for built-in aerospace reasoning engine)
            </span>
          </div>

          {/* Provider Selection Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAiProvider("gemini")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                aiProvider === "gemini"
                  ? "bg-cyan-500/20 border-cyan-400/60 text-cyan-200 shadow-sm"
                  : "bg-black/30 border-white/5 text-gray-400 hover:text-white"
              }`}
            >
              Google Gemini API (1.5 Flash)
            </button>
            <button
              onClick={() => setAiProvider("anthropic")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                aiProvider === "anthropic"
                  ? "bg-purple-500/20 border-purple-400/60 text-purple-200 shadow-sm"
                  : "bg-black/30 border-white/5 text-gray-400 hover:text-white"
              }`}
            >
              Anthropic Claude API (3.5 Sonnet)
            </button>
            <button
              onClick={() => setAiProvider("builtin")}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                aiProvider === "builtin"
                  ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-sm"
                  : "bg-black/30 border-white/5 text-gray-400 hover:text-white"
              }`}
            >
              Built-In Offline Engine
            </button>
          </div>

          {aiProvider !== "builtin" && (
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder={
                  aiProvider === "gemini"
                    ? "Paste Google Gemini API Key (AIzaSy...)"
                    : "Paste Anthropic API Key (sk-ant-...)"
                }
                className="flex-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-mono"
              />
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-500 text-black hover:bg-cyan-400 transition-all"
              >
                Save Key
              </button>
            </div>
          )}
        </div>
      )}

      {/* Chat Messages Stream */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
        {messages.map((m) => {
          const isUser = m.sender === "user";

          return (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs ${
                  isUser
                    ? "bg-purple-500/20 border border-purple-500/40 text-purple-300"
                    : "bg-cyan-500/20 border border-cyan-400/40 text-cyan-300"
                }`}
              >
                {isUser ? <User size={15} /> : <Bot size={15} />}
              </div>

              <div
                className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed space-y-2 shadow-lg ${
                  isUser
                    ? "bg-purple-950/40 border border-purple-500/30 text-purple-100 rounded-tr-none"
                    : "bg-[#0e111a]/95 border border-white/10 text-gray-200 rounded-tl-none backdrop-blur-xl"
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
                <div className="text-[9px] font-mono text-gray-500 text-right">
                  {new Date(m.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          );
        })}

        {isAssistantThinking && (
          <div className="flex items-center gap-3 text-cyan-400 text-xs font-mono">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center animate-pulse">
              <Bot size={15} />
            </div>
            <div className="p-3 rounded-xl bg-[#0e111a]/95 border border-white/10 flex items-center gap-2">
              <Sparkles size={12} className="animate-spin" />
              <span>Analyzing CAD kinematic parameters &amp; AMM manuals...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div className="mb-3">
        <div className="text-[10px] font-mono text-gray-400 mb-1.5 flex items-center gap-1.5">
          <HelpCircle size={11} className="text-cyan-400" />
          <span>Recommended Engineering Inquiries:</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {prompts.map((p, i) => (
            <button
              key={i}
              onClick={() => sendMessage(p)}
              disabled={isAssistantThinking}
              className="px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 text-[11px] text-gray-300 hover:text-white whitespace-nowrap transition-all flex items-center gap-1.5 flex-shrink-0"
            >
              <span>{p}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Prompt Input Box */}
      <div className="p-2 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl flex items-center gap-2 shadow-2xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
          placeholder={`Ask AeroMentor about ${machine.name} metallurgy, fatigue limits, tolerances...`}
          className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isAssistantThinking}
          className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-black font-bold hover:brightness-110 disabled:opacity-30 transition-all shadow-md shadow-cyan-400/20 flex-shrink-0"
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
};
