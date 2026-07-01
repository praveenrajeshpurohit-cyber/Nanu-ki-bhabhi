import React, { useState } from "react";
import * as Icons from "lucide-react";
import { interactiveTrivia } from "../data";

interface TriviaSectionProps {
  onInteract: (msg: string) => void;
  onSpawnConfetti: () => void;
}

export const TriviaSection: React.FC<TriviaSectionProps> = ({ onInteract, onSpawnConfetti }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showFact, setShowFact] = useState(false);
  const [answersStatus, setAnswersStatus] = useState<{ [key: number]: boolean }>({});

  const currentQuestion = interactiveTrivia[currentQuestionIndex];

  const handleOptionSelect = (optionIdx: number) => {
    if (isSubmitted) return;
    setSelectedOption(optionIdx);
  };

  const handleSubmit = () => {
    if (selectedOption === null || isSubmitted) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    setIsSubmitted(true);
    setShowFact(true);
    
    // Save answer status
    setAnswersStatus((prev) => ({
      ...prev,
      [currentQuestionIndex]: isCorrect
    }));

    if (isCorrect) {
      onSpawnConfetti();
      onInteract(`Correct trivia answer on Q${currentQuestionIndex + 1}!`);
    } else {
      onInteract(`Incorrect trivia answer on Q${currentQuestionIndex + 1}.`);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setShowFact(false);
    setCurrentQuestionIndex((prev) => (prev + 1) % interactiveTrivia.length);
  };

  return (
    <div className="w-full bg-white/30 backdrop-blur-md rounded-[32px] p-6 border border-white/60 shadow-xl relative overflow-hidden">
      <div className="text-center mb-6">
        <span className="text-xs font-semibold tracking-[0.3em] uppercase text-rose-500/80 block">
          <Icons.HelpCircle className="w-3.5 h-3.5 inline mr-1" /> Sibling Love Quiz
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif italic text-rose-900 mt-2 font-medium">
          How Well Do We Match?
        </h2>
        <div className="w-8 h-[1px] bg-rose-300 mx-auto my-2" />
        <p className="text-xs text-rose-700/80 font-sans">
          Take Nanu's custom mini-quiz to verify the Bhabhi-Devar code!
        </p>
      </div>

      {/* Progress indicators */}
      <div className="flex justify-center gap-2 mb-6">
        {interactiveTrivia.map((_, idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentQuestionIndex
                ? "w-8 bg-rose-500"
                : answersStatus[idx] !== undefined
                ? "w-4 bg-rose-400"
                : "w-4 bg-rose-200/50"
            }`}
          />
        ))}
      </div>

      {/* Question container */}
      <div id={`question-box-${currentQuestionIndex}`} className="flex flex-col gap-4">
        <div className="bg-rose-100/40 p-4 rounded-2xl border border-rose-200/40">
          <p className="text-xs text-rose-500 font-bold uppercase tracking-wider mb-1 font-sans">
            Question {currentQuestionIndex + 1} of {interactiveTrivia.length}
          </p>
          <h3 className="font-serif text-base sm:text-lg font-bold text-rose-950 leading-snug">
            {currentQuestion.question}
          </h3>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-2.5">
          {currentQuestion.options.map((option, idx) => {
            let optionStyle = "border-white/50 bg-white/20 hover:border-rose-400 hover:bg-rose-100/30 text-rose-950";
            let checkIcon = null;

            if (selectedOption === idx) {
              optionStyle = "border-rose-500 bg-rose-100/50 text-rose-900 font-bold";
            }

            if (isSubmitted) {
              if (idx === currentQuestion.correctAnswer) {
                optionStyle = "border-emerald-500/50 bg-emerald-50/70 text-emerald-900 font-bold";
                checkIcon = <Icons.Check className="w-4 h-4 text-emerald-600" />;
              } else if (selectedOption === idx) {
                optionStyle = "border-rose-500/50 bg-rose-50/70 text-rose-900";
                checkIcon = <Icons.X className="w-4 h-4 text-rose-600" />;
              } else {
                optionStyle = "border-white/20 bg-white/10 text-rose-900/40 cursor-not-allowed";
              }
            }

            return (
              <button
                key={idx}
                id={`option-${idx}`}
                disabled={isSubmitted}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-center justify-between cursor-pointer focus:outline-none ${optionStyle}`}
              >
                <span className="font-sans font-medium">{option}</span>
                {checkIcon}
              </button>
            );
          })}
        </div>

        {/* Fun Fact / Feedback Panel */}
        {showFact && (
          <div className="bg-amber-50/80 backdrop-blur-sm border border-amber-200/40 rounded-xl p-4 mt-2 animate-fadeIn flex gap-3">
            <div className="p-2 bg-amber-100 rounded-lg shrink-0 self-start">
              <Icons.Sparkles className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="text-2xs uppercase font-bold tracking-wider text-amber-800">
                Nanu says:
              </p>
              <p className="text-xs text-rose-900 font-serif mt-0.5 leading-relaxed italic">
                &ldquo;{currentQuestion.funFact}&rdquo;
              </p>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-4 flex justify-end">
          {!isSubmitted ? (
            <button
              id="submit-answer-button"
              disabled={selectedOption === null}
              onClick={handleSubmit}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all duration-200 flex items-center gap-1 ${
                selectedOption !== null
                  ? "bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                  : "bg-rose-200 text-rose-400 cursor-not-allowed"
              }`}
            >
              <span>Verify Answer</span>
              <Icons.ShieldCheck className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="next-question-button"
              onClick={handleNext}
              className="px-6 py-2.5 bg-rose-900 hover:bg-rose-950 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center gap-1.5"
            >
              <span>
                {currentQuestionIndex === interactiveTrivia.length - 1
                  ? "Play Again"
                  : "Next Question"}
              </span>
              <Icons.ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
