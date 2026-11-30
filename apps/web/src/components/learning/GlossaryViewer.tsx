import React from "react";
import { useLearningStore } from "../../stores/useLearningStore";
import { GLOSSARY_TERMS, GlossaryTerm } from "../../data/learningData";
import { Search, BookOpen, Tag, ArrowUpRight } from "lucide-react";

const CATEGORIES = [
  "All",
  "Aerospace",
  "Hydraulics",
  "Thermodynamics",
  "Kinematics",
  "Materials",
  "Maintenance",
  "Fasteners",
];

export const GlossaryViewer: React.FC = () => {
  const {
    glossarySearchQuery,
    glossarySelectedCategory,
    setGlossarySearch,
    setGlossaryCategory,
  } = useLearningStore();

  const filtered = GLOSSARY_TERMS.filter((t) => {
    const matchesSearch =
      t.term.toLowerCase().includes(glossarySearchQuery.toLowerCase()) ||
      t.definition.toLowerCase().includes(glossarySearchQuery.toLowerCase()) ||
      t.applicationExample.toLowerCase().includes(glossarySearchQuery.toLowerCase());

    const matchesCat =
      !glossarySelectedCategory ||
      glossarySelectedCategory === "All" ||
      t.category === glossarySelectedCategory;

    return matchesSearch && matchesCat;
  });

  return (
    <div className="h-full max-w-5xl mx-auto flex flex-col p-6 overflow-hidden">
      {/* Search and Filters Header */}
      <div className="space-y-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">
            Aerospace &amp; Mechanical Engineering Lexicon
          </h2>
          <p className="text-xs text-gray-400">
            Authoritative definitions, mechanical laws, and real-world aviation applications.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              value={glossarySearchQuery}
              onChange={(e) => setGlossarySearch(e.target.value)}
              placeholder="Search terms, failure modes, formulas..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0e111a]/95 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {CATEGORIES.map((cat) => {
              const isActive =
                (!glossarySelectedCategory && cat === "All") ||
                glossarySelectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setGlossaryCategory(cat === "All" ? null : cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                    isActive
                      ? "bg-cyan-500/20 border-cyan-400/50 text-cyan-200 shadow-sm"
                      : "bg-[#0e111a] border-white/5 text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Glossary Cards Grid */}
      <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((t, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl flex flex-col justify-between hover:border-cyan-500/30 transition-all shadow-xl"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">{t.term}</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {t.category}
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">{t.definition}</p>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  Engineering Application
                </span>
                <p className="text-xs text-gray-400 leading-snug">{t.applicationExample}</p>
              </div>
            </div>

            {t.relatedParts.length > 0 && (
              <div className="pt-3 border-t border-white/5 mt-4 flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-mono text-gray-500">Related Parts:</span>
                {t.relatedParts.map((rp, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-gray-400"
                  >
                    {rp}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full py-16 text-center text-gray-500 font-mono text-xs">
            No terms matching your search criteria.
          </div>
        )}
      </div>
    </div>
  );
};
