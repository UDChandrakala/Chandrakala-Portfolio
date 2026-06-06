import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Brain, Loader, CheckCircle2, AlertTriangle, Layers, ArrowRight, CornerDownRight, FileText, Sparkles } from 'lucide-react';

export function FakeNewsProject() {
  const [headline, setHeadline] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    classification: 'REAL' | 'FAKE';
    tokens: string[];
    stemmed: string[];
    tfIdf: { word: string; value: number }[];
    confidence: number;
  } | null>(null);

  const sampleHeadlines = [
    "NASA confirms discovery of ancient alien database orbiting Mars.",
    "B.Tech students at MITS develop a state-of-the-art NLP engine.",
    "Global reserve bank drops currency interest index to absolute zero.",
    "Secret superfood found in local garden cures aging process overnight."
  ];

  // Simulated lexical NLP analyzer utilizing tokenizers, stemming, and TF-IDF
  const runNLPAnalysis = (text: string) => {
    if (!text.trim()) return;
    setAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      // Custom heuristic evaluation for predictive simulation feel
      const words = text.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").split(/\s+/);
      const stopWords = ['a', 'an', 'the', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'of', 'for', 'to', 'and', 'or', 'but'];
      
      // Tokenize
      const tokens = words.filter(w => w.length > 0);
      
      // Stem (Simulated Porter Stemmer results)
      const stemmed = tokens.map(w => {
        if (w.endsWith('ing')) return w.substring(0, w.length - 3);
        if (w.endsWith('ed')) return w.substring(0, w.length - 2);
        if (w.endsWith('ies')) return w.substring(0, w.length - 3) + 'y';
        if (w.endsWith('s') && w.length > 3) return w.substring(0, w.length - 1);
        return w;
      });

      // TF-IDF Weight Calculation Simulator
      const tfIdfMap = tokens
        .filter(w => !stopWords.includes(w))
        .map(w => {
          const tf = 1 / tokens.length;
          // Assign random but deterministic idf values for visualization
          const idf = Math.log(10 / (w.length % 5 + 1.2)) + 1.1;
          return { word: w, value: parseFloat((tf * idf).toFixed(4)) };
        })
        .sort((a, b) => b.value - a.value)
        .slice(0, 6);

      // Simple probabilistic determination based on exaggerated/clickbait keywords
      const fakeKeywords = ['alien', 'secret', 'overnight', 'underground', 'conspiracy', 'cure', 'illuminati', 'hidden', 'miracle', 'never', 'uncovered'];
      const realKeywords = ['mits', 'ai', 'study', 'development', 'science', 'technology', 'university', 'research', 'verified', 'climate'];
      
      let fakeScore = 0.5; // baseline index
      tokens.forEach(w => {
        if (fakeKeywords.includes(w)) fakeScore += 0.25;
        if (realKeywords.includes(w)) fakeScore -= 0.20;
      });

      // Keep score in boundaries [0.1, 0.9]
      fakeScore = Math.max(0.08, Math.min(0.92, fakeScore));
      
      const isFake = fakeScore > 0.52;
      const confidence = isFake ? Math.round(fakeScore * 100) : Math.round((1 - fakeScore) * 100);

      setResult({
        score: fakeScore,
        classification: isFake ? 'FAKE' : 'REAL',
        tokens,
        stemmed,
        tfIdf: tfIdfMap.length > 0 ? tfIdfMap : [{ word: 'None', value: 0 }],
        confidence
      });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-emerald-400 opacity-30 select-none">
        NLP_CLASSIFIER_MODULE // PORTFOLIO_V3
      </div>

      <div className="flex items-center gap-2 mb-5">
        <Brain className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">Interactive NLP Classifier Model Simulator</h3>
      </div>

      <p className="text-xs text-white/60 mb-5 leading-relaxed font-sans">
        Validate how news headlines rank under localized token parsing and probability vectors. 
        Enter custom captions or tap a quick simulation header below.
      </p>

      {/* Inputs */}
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-3 text-white/30"><Search className="w-4 h-4" /></span>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. MITS researchers deploy highly responsive automated systems..."
              className="w-full bg-slate-950/70 text-xs text-white placeholder-white/30 pl-10 pr-4 py-3 rounded-xl border border-white/10 focus:border-emerald-500/40 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all font-sans"
            />
          </div>
          <button
            onClick={() => runNLPAnalysis(headline)}
            disabled={analyzing || !headline.trim()}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold px-5 py-3 rounded-xl transition-all shadow-md shadow-emerald-500/10 disabled:opacity-40 flex items-center gap-1.5 shrink-0"
          >
            {analyzing ? <Loader className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
            Analyze
          </button>
        </div>

        {/* Premade headlines */}
        <div className="space-y-1.5">
          <div className="text-[10px] text-white/40 font-mono">QUICK TEST HOOKS:</div>
          <div className="flex flex-wrap gap-2">
            {sampleHeadlines.map((sh, k) => (
              <button
                key={k}
                onClick={() => {
                  setHeadline(sh);
                  runNLPAnalysis(sh);
                }}
                className="text-[11px] text-white/70 bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/20 px-3 py-1.5 rounded-lg text-start transition-all duration-200"
              >
                {sh}
              </button>
            ))}
          </div>
        </div>

        {/* Results Screen */}
        <AnimatePresence mode="wait">
          {analyzing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="border border-cyan-500/25 bg-cyan-950/10 rounded-xl p-5 flex flex-col items-center justify-center h-48 space-y-3"
            >
              <Loader className="w-8 h-8 text-cyan-400 animate-spin" />
              <div className="text-center">
                <p className="text-xs text-cyan-400 font-mono tracking-wider animate-pulse uppercase">INIT_NLP_PIPELINE</p>
                <p className="text-[10px] text-white/45 font-mono">Lemmatizing tokens & formulating TF-IDF vectors...</p>
              </div>
            </motion.div>
          )}

          {!analyzing && result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-white/10 bg-slate-950/40 rounded-xl p-5 space-y-5"
            >
              {/* Classification Banner */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div>
                  <div className="text-[10px] text-white/40 font-mono tracking-wider">PREDICTIVE VERDICT</div>
                  <div className="flex items-center gap-2 mt-1">
                    {result.classification === 'REAL' ? (
                      <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/30 text-green-400 px-3 py-1 rounded-lg text-xs font-semibold font-mono shadow-md shadow-green-500/5">
                        <CheckCircle2 className="w-4 h-4" /> SECURE_REAL
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 text-rose-400 px-3 py-1 rounded-lg text-xs font-semibold font-mono shadow-md shadow-rose-500/5">
                        <AlertTriangle className="w-4 h-4" /> DECEPTIVE_FAKE
                      </div>
                    )}
                    <span className="text-xs text-white/60 font-mono">Confidence: <b className="text-white">{result.confidence}%</b></span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-white/40 font-mono">REGRESSION INDEX</div>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1">
                    {result.score.toFixed(3)}
                  </div>
                </div>
              </div>

              {/* Advanced ML Pipeline Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                {/* Tokenizer */}
                <div className="bg-white/5 rounded-lg p-3.5 border border-white/5">
                  <div className="flex items-center gap-1.5 text-white/75 font-semibold text-[11px] mb-2 border-b border-white/5 pb-1 select-none">
                    <Layers className="w-3.5 h-3.5 text-cyan-400" />
                    1. TOKENIZATION LOGS
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {result.tokens.map((t, index) => (
                      <span key={index} className="text-[9.5px] bg-slate-900 text-white/60 px-1.5 py-0.5 rounded border border-white/5">
                        "{t}"
                      </span>
                    ))}
                  </div>
                </div>

                {/* Term Weight Indices */}
                <div className="bg-white/5 rounded-lg p-3.5 border border-white/5">
                  <div className="flex items-center gap-1.5 text-white/75 font-semibold text-[11px] mb-2 border-b border-white/5 pb-1 select-none">
                    <FileText className="w-3.5 h-3.5 text-purple-400" />
                    2. CALIBRATED TF-IDF ARRAYS
                  </div>
                  <div className="space-y-1.5">
                    {result.tfIdf.map((tf, index) => (
                      <div key={index} className="flex justify-between items-center text-[10px]">
                        <span className="text-cyan-400">"{tf.word}"</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-white/10 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-purple-400 h-full" style={{ width: `${Math.min(100, tf.value * 200)}%` }} />
                          </div>
                          <span>{tf.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Highlight pipeline concept */}
              <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-lg p-3 text-[11px] text-indigo-200/80 font-mono flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <p className="font-semibold text-white">How this pipeline maps out:</p>
                  <p className="text-[10px] mt-0.5 text-indigo-300">
                    Input Headline &rarr; Standard regex token stripping &rarr; Text cleaning stop-word exclusions &rarr; Weighted TF-IDF parsing &rarr; Scikit-Learn Multiclass Bayes model classification.
                  </p>
                </div>
              </div>

              {/* Clear button */}
              <button
                onClick={() => {
                  setHeadline('');
                  setResult(null);
                }}
                className="w-full text-center text-[10px] text-white/40 hover:text-white/80 transition-colors uppercase font-mono tracking-wider pt-2 border-t border-white/5"
              >
                Reset Analyzer Payload
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
