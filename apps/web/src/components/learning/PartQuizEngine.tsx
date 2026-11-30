import React from "react";
import { useLearningStore } from "../../stores/useLearningStore";
import { useInspectionStore } from "../../stores/useInspectionStore";
import { useGameStore } from "../../stores/useGameStore";
import { QUIZ_QUESTIONS } from "../../data/learningData";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  AlertCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Flame,
  Award,
  Eye,
  Crosshair,
} from "lucide-react";

export const PartQuizEngine: React.FC = () => {
  const {
    currentMachineId,
    activeQuizIndex,
    selectedOptionIndex,
    quizSubmitted,
    score,
    streak,
    quizCompleted,
    userAnswers,
    selectQuizOption,
    submitQuizAnswer,
    nextQuizQuestion,
    resetQuiz,
  } = useLearningStore();

  const { setMachineId: setInspectMachineId, selectPart } = useInspectionStore();
  const { setView } = useGameStore();

  const handleInspectTarget = (meshName: string) => {
    setInspectMachineId(currentMachineId);
    selectPart(meshName);
    setView("INSPECT");
  };

  const questions = QUIZ_QUESTIONS[currentMachineId] || [];
  const currentQuestion = questions[activeQuizIndex];

  if (!questions.length) {
    return (
      <div className="p-8 text-center text-gray-400 font-mono">
        No quiz questions configured for this mechanism yet.
      </div>
    );
  }

  // Completed State View
  if (quizCompleted) {
    const total = questions.length;
    const correctCount = userAnswers.filter((a) => a.isCorrect).length;
    const accuracy = Math.round((correctCount / total) * 100);

    let grade = "C";
    if (accuracy >= 90) grade = "A+";
    else if (accuracy >= 80) grade = "A";
    else if (accuracy >= 70) grade = "B";

    return (
      <div className="h-full flex items-center justify-center p-6">
        <div className="w-full max-w-md p-8 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl shadow-2xl text-center space-y-6 animate-in fade-in duration-300">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Trophy size={32} />
          </div>

          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">
              Assessment Completed
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">Quiz Report Card</h2>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-gray-400">Score</div>
              <div className="text-lg font-bold text-amber-300">{score}</div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-gray-400">Accuracy</div>
              <div className="text-lg font-bold text-emerald-300">{accuracy}%</div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-gray-400">Grade</div>
              <div className="text-lg font-bold text-cyan-300">{grade}</div>
            </div>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            You successfully answered {correctCount} of {total} technical questions on this
            mechanism. Keep practicing to achieve master mechanical certification!
          </p>

          <button
            onClick={resetQuiz}
            className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-400 to-teal-400 text-black hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-cyan-400/20 flex items-center justify-center gap-2"
          >
            <RotateCcw size={15} />
            <span>Retake Assessment</span>
          </button>
        </div>
      </div>
    );
  }

  const isCurrentCorrect =
    quizSubmitted && selectedOptionIndex === currentQuestion.correctOptionIndex;

  return (
    <div className="h-full max-w-3xl mx-auto flex flex-col justify-between p-6">
      {/* Top Status Bar */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl mb-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="text-xs font-mono text-gray-400">
            Question{" "}
            <span className="text-white font-bold">
              {activeQuizIndex + 1}
            </span>{" "}
            / {questions.length}
          </div>
          <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-teal-400"
              style={{
                width: `${((activeQuizIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          {streak > 1 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-mono font-bold">
              <Flame size={13} />
              <span>{streak} Streak!</span>
            </div>
          )}

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
            <Trophy size={13} />
            <span>{score} pts</span>
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="flex-1 flex flex-col justify-between p-8 rounded-2xl bg-[#0e111a]/95 border border-white/10 backdrop-blur-xl shadow-2xl">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 uppercase">
                {currentQuestion.type}
              </span>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono text-cyan-200 bg-white/[0.03] border border-white/5">
                <Crosshair size={12} className="text-cyan-400" />
                <span>Target: {currentQuestion.partDisplayName}</span>
              </div>
            </div>

            <button
              onClick={() => handleInspectTarget(currentQuestion.targetMeshName)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 transition-all shadow-sm"
              title="Locate and inspect this component in 3D Lab"
            >
              <Eye size={13} />
              <span>Locate in 3D Lab</span>
            </button>
          </div>

          <h3 className="text-lg font-bold text-white leading-relaxed">
            {currentQuestion.prompt}
          </h3>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOptionIndex === idx;
              let style =
                "bg-white/[0.02] border-white/5 text-gray-300 hover:bg-white/5";

              if (quizSubmitted) {
                if (idx === currentQuestion.correctOptionIndex) {
                  style =
                    "bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-md shadow-emerald-500/10";
                } else if (isSelected) {
                  style = "bg-red-500/20 border-red-500/60 text-red-200";
                } else {
                  style = "bg-white/[0.01] border-white/5 text-gray-500 opacity-50";
                }
              } else if (isSelected) {
                style =
                  "bg-cyan-500/15 border-cyan-400/60 text-cyan-200 shadow-md shadow-cyan-500/10";
              }

              return (
                <button
                  key={idx}
                  onClick={() => selectQuizOption(idx)}
                  disabled={quizSubmitted}
                  className={`w-full p-4 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between gap-3 ${style}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-[10px] font-mono font-bold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>

                  {quizSubmitted && idx === currentQuestion.correctOptionIndex && (
                    <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                  )}
                  {quizSubmitted && isSelected && idx !== currentQuestion.correctOptionIndex && (
                    <XCircle size={16} className="text-red-400 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {quizSubmitted && (
            <div
              className={`p-4 rounded-xl border text-xs leading-relaxed animate-in fade-in duration-200 ${
                isCurrentCorrect
                  ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-200"
                  : "bg-red-950/20 border-red-500/30 text-red-200"
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold mb-1 font-mono">
                {isCurrentCorrect ? (
                  <>
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>CORRECT (+100 PTS)</span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={14} className="text-red-400" />
                    <span>INCORRECT (-20 PTS)</span>
                  </>
                )}
              </div>
              <p className="text-gray-300">{currentQuestion.explanation}</p>
              {currentQuestion.referenceStandard && (
                <div className="text-[10px] font-mono text-gray-500 mt-2">
                  Reference: {currentQuestion.referenceStandard}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="pt-6 border-t border-white/10 mt-6 flex justify-end">
          {!quizSubmitted ? (
            <button
              onClick={submitQuizAnswer}
              disabled={selectedOptionIndex === null}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-400 to-teal-400 text-black hover:brightness-110 disabled:opacity-40 transition-all shadow-lg shadow-cyan-400/20"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={nextQuizQuestion}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-400 to-teal-400 text-black hover:brightness-110 transition-all shadow-lg shadow-emerald-400/20"
            >
              <span>Next Question</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
