import { useState } from 'react';
import { SKILLS_DATA } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Star, Code, Database, Brain, Sparkles, Terminal } from 'lucide-react';

export function SkillsGalaxy() {
  const categories = ['All', 'Programming', 'AI & ML', 'Database', 'Core', 'Web', 'Tools'] as const;
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[number]>('All');

  const filteredSkills = SKILLS_DATA.filter(sk => {
    if (selectedCategory === 'All') return true;
    return sk.category === selectedCategory;
  });

  // Assign distinct themed colored glows to categories
  const categoryGlows: Record<string, string> = {
    'Programming': 'border-purple-500/20 group-hover:border-purple-500/40 text-purple-400 [box-shadow:0_0_15px_rgba(123,47,255,0.06)] bg-purple-500/5',
    'AI & ML': 'border-emerald-500/20 group-hover:border-emerald-500/40 text-emerald-400 [box-shadow:0_0_15px_rgba(0,255,157,0.06)] bg-emerald-500/5',
    'Database': 'border-cyan-500/20 group-hover:border-cyan-500/40 text-cyan-400 [box-shadow:0_0_15px_rgba(0,245,255,0.06)] bg-cyan-500/5',
    'Core': 'border-pink-500/20 group-hover:border-pink-500/40 text-pink-400 [box-shadow:0_0_15px_rgba(236,72,153,0.06)] bg-pink-500/5',
    'Web': 'border-amber-500/20 group-hover:border-amber-500/40 text-amber-400 [box-shadow:0_0_15px_rgba(245,158,11,0.06)] bg-amber-500/5',
    'Tools': 'border-indigo-500/20 group-hover:border-indigo-500/40 text-indigo-400 [box-shadow:0_0_15px_rgba(99,102,241,0.06)] bg-indigo-500/5',
  };

  const getCategoryIcons = (cat: string) => {
    switch (cat) {
      case 'Programming': return <Code className="w-4 h-4 text-purple-400" />;
      case 'AI & ML': return <Brain className="w-4 h-4 text-emerald-400" />;
      case 'Database': return <Database className="w-4 h-4 text-cyan-400" />;
      default: return <Sparkles className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Toggles Slider */}
      <div className="flex flex-wrap gap-2 pb-2">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setSelectedCategory(cat)}
            className={`text-xs font-mono px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-md shadow-cyan-500/10 scale-[1.03]'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Grid wrapper */}
      <motion.div 
        layout 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((sk) => {
            const glowClass = categoryGlows[sk.category] || 'border-white/10 text-cyan-300 bg-white/5';
            
            return (
              <motion.div
                key={sk.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className={`group border h-full rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] ${glowClass}`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      {getCategoryIcons(sk.category)}
                      <h4 className="text-sm font-semibold tracking-wide text-white group-hover:text-cyan-400 transition-colors">
                        {sk.name}
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-white/35 uppercase tracking-wider">{sk.category}</span>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-white/65 mt-2.5 mb-4 font-sans">
                    {sk.description}
                  </p>
                </div>

                <div className="space-y-2 mt-auto">
                  <div className="flex justify-between items-center text-[10px] font-mono select-none">
                    <span className="text-white/40">PROFICIENCY ARRAYS</span>
                    <span className="text-white">{sk.level}%</span>
                  </div>
                  
                  {/* Skill level indicator scale */}
                  <div className="w-full bg-slate-950/85 h-1.5 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        sk.category === 'AI & ML' ? 'bg-emerald-400' :
                        sk.category === 'Programming' ? 'bg-purple-400' :
                        'bg-cyan-400'
                      }`}
                      style={{ width: `${sk.level}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
