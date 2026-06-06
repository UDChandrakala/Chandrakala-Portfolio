import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, HelpCircle, CheckCircle, AlertCircle, Sparkles, Award } from 'lucide-react';

interface Question {
  german: string;
  english: string;
  options: string[];
}

export function GermanQuiz() {
  const dataset: Question[] = [
    { german: "Guten Tag", english: "Good day", options: ["Good night", "Good day", "Excuse me", "Thank you"] },
    { german: "Wie geht es Ihnen?", english: "How are you? (formal)", options: ["Who are you?", "How are you? (formal)", "Where is it?", "See you soon"] },
    { german: "Künstliche Intelligenz", english: "Artificial Intelligence", options: ["Cognitive Computer", "Cyber space", "Quantum Network", "Artificial Intelligence"] },
    { german: "Maschinelles Lernen", english: "Machine Learning", options: ["Mobile Device", "Machine Learning", "System Optimization", "Mathematics Algorithm"] },
    { german: "Danke schön", english: "Thank you very much", options: ["Hello there", "Goodbye friend", "Thank you very much", "I am sorry"] }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isDone, setIsDone] = useState(false);
  const [score, setScore] = useState(0);

  const checkAnswer = (opt: string) => {
    if (selectedOpt) return;
    setSelectedOpt(opt);
    const correct = opt === dataset[currentIndex].english;
    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedOpt(null);
    if (currentIndex < dataset.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsDone(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOpt(null);
    setIsDone(false);
    setScore(0);
  };

  return (
    <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-[#00F5FF] opacity-30 select-none">
        DEUTSCHE_AKADEMIE // CERT_76
      </div>

      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-[#00F5FF]" />
        <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">German Language Interactive Sandbox</h3>
      </div>

      <p className="text-xs text-white/60 mb-5 leading-relaxed font-sans">
        Celebrating UD. Chandrakala's <b>NPTEL German Language-I (Elite + Silver Certificate, Score: 76%)</b> milestone. Match the computer-science or common words below:
      </p>

      {/* Main Container */}
      <div className="bg-slate-950/70 rounded-xl border border-white/5 p-5 min-h-[170px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-4"
            >
              {/* Tracker */}
              <div className="flex justify-between items-center text-[10px] font-mono text-white/40">
                <span>QUESTION {currentIndex + 1} OF {dataset.length}</span>
                <span>Score: {score}/{currentIndex}</span>
              </div>

              {/* Active German word */}
              <div className="text-center py-2">
                <span className="text-[10px] font-mono text-cyan-400 block tracking-wider uppercase">GERMAN PHRASE</span>
                <span className="text-lg md:text-xl font-bold font-sans text-white mt-1 block">
                  {dataset[currentIndex].german}
                </span>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dataset[currentIndex].options.map((opt, i) => {
                  const isSelected = selectedOpt === opt;
                  const isCorrect = opt === dataset[currentIndex].english;
                  const isWrongAndSelected = isSelected && !isCorrect;

                  let optStyle = 'border-white/10 text-white/70 hover:bg-white/5 hover:text-white';
                  if (selectedOpt) {
                    if (isCorrect) {
                      optStyle = 'bg-green-500/10 border-green-500/30 text-green-400 font-medium';
                    } else if (isWrongAndSelected) {
                      optStyle = 'bg-rose-500/10 border-rose-500/30 text-rose-400 font-medium';
                    } else {
                      optStyle = 'border-white/5 text-white/30 pointer-events-none';
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={!!selectedOpt}
                      onClick={() => checkAnswer(opt)}
                      className={`text-start text-xs font-sans px-3.5 py-2.5 rounded-xl border transition-all ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Action row */}
              {selectedOpt && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-between items-center pt-2 border-t border-white/5 text-[11px]"
                >
                  <span className="font-sans flex items-center gap-1">
                    {selectedOpt === dataset[currentIndex].english ? (
                      <em className="text-green-400 flex items-center gap-1 font-semibold not-italic"><CheckCircle className="w-3.5 h-3.5" /> Correct! True translation.</em>
                    ) : (
                      <em className="text-rose-400 flex items-center gap-1 font-semibold not-italic"><AlertCircle className="w-3.5 h-3.5" /> Correct translation was: <b className="text-white">"{dataset[currentIndex].english}"</b></em>
                    )}
                  </span>
                  <button
                    onClick={nextQuestion}
                    className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3 py-1 rounded text-[10px] font-mono transition-all"
                  >
                    CONTINUE &rarr;
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="isdone"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-4 space-y-4"
            >
              <div className="w-12 h-12 bg-green-500/10 border border-green-500/25 rounded-full flex items-center justify-center mx-auto text-green-400 animate-bounce">
                <Award className="w-6 h-6 text-green-400" />
              </div>

              <div>
                <h4 className="text-md font-semibold text-white tracking-tight">Translation Challenge Finished!</h4>
                <p className="text-xs text-white/50 mt-1 leading-relaxed">
                  You resolved <b className="text-[#00F5FF]">{score} answers</b> exactly from {dataset.length} questions.
                </p>
              </div>

              <div className="flex gap-2 max-w-xs mx-auto pt-2">
                <button
                  onClick={handleRestart}
                  className="flex-1 border border-white/10 hover:bg-white/5 text-white/80 py-1.5 rounded-lg text-xs transition-colors font-mono"
                >
                  TRY QUIZ AGAIN
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
