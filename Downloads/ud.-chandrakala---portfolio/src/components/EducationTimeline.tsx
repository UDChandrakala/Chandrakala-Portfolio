import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../types';
import { Award, Calendar, GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';

export function EducationTimeline() {
  const scorecards = [
    {
      level: 'B.Tech Undergrad',
      grade: '9.52 CGPA',
      scale: 'Current Standing',
      percentage: 95.2,
      color: 'bg-indigo-500',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/30'
    },
    {
      level: 'Intermediate Board',
      grade: '98.6%',
      scale: 'State High Standing',
      percentage: 98.6,
      color: 'bg-cyan-500',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/30'
    },
    {
      level: 'SSC Board (Schooling)',
      grade: '100%',
      scale: 'Perfect Record',
      percentage: 100,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30'
    }
  ];

  const focusAreas = [
    { name: 'Python, Java & Programming foundations', score: 95 },
    { name: 'Database Management Systems (MySQL, ER-Design)', score: 90 },
    { name: 'Data Structures & Object-Oriented Logic', score: 85 },
    { name: 'Machine Learning algorithms & NLP Tokenizers', score: 88 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT COLUMN: Academic Performance Scores Dashboard (Theme: Normal, clean, dashboard-like) */}
      <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 to-slate-900 border border-white/10 rounded-2xl p-6 relative overflow-hidden h-full space-y-6">
        
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#00F5FF]" />
          <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">Scholastic Scorecard</h3>
        </div>

        <p className="text-xs text-white/60 leading-relaxed">
          Detailed metrics showing continuous academic dedication and high-performance caliber with strong roots in computer science.
        </p>

        {/* Normal percentage gauge bars */}
        <div className="space-y-4">
          {scorecards.map((sc, i) => (
            <div key={i} className={`p-4 rounded-xl border ${sc.borderColor} ${sc.bgColor} space-y-2`}>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs text-white font-semibold">{sc.level}</h4>
                  <p className="text-[10px] text-white/50">{sc.scale}</p>
                </div>
                <span className="text-sm font-bold font-mono text-white bg-slate-950/60 px-2.5 py-1 rounded border border-white/10 shadow-sm">
                  {sc.grade}
                </span>
              </div>
              <div className="w-full bg-slate-950/60 rounded-full h-2 overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${sc.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`h-full ${sc.color} rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Core Subject Focus Areas with standard indicators */}
        <div className="pt-4 border-t border-white/5 space-y-3">
          <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#00FF57] font-bold">Subject Base Strength</h4>
          <div className="space-y-2.5 text-xs text-white/70">
            {focusAreas.map((fa, j) => (
              <div key={j} className="space-y-1">
                <div className="flex justify-between text-[11px] font-sans">
                  <span>{fa.name}</span>
                  <span className="font-mono text-[10px] text-[#00F5FF]">{fa.score}%</span>
                </div>
                <div className="w-full bg-slate-950/60 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${fa.score}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: j * 0.05 }}
                    className="h-full bg-cyan-400 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Normal Academic Timeline Cards with chronological dates */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap className="w-5 h-5 text-[#00F5FF]" />
          <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">Academic Milestones</h3>
        </div>

        <div className="relative border-l-2 border-white/10 pl-6 ml-3 space-y-8">
          {EDUCATION_DATA.map((edu, idx) => {
            const isLatest = idx === EDUCATION_DATA.length - 1;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Clean normal Node marker */}
                <div className="absolute -left-[35px] top-1.5 w-4 h-4 bg-[#050816] rounded-full border border-white/20 flex items-center justify-center">
                  <div className={`w-2.5 h-2.5 rounded-full ${isLatest ? 'bg-purple-400' : 'bg-cyan-400'}`} />
                </div>

                <div className="bg-gradient-to-r from-white/5 to-white/0 border border-white/10 hover:border-white/15 rounded-xl p-5 hover:bg-white/5 transition-all relative">
                  {isLatest && (
                    <span className="absolute top-4 right-4 flex items-center gap-1 text-[9px] bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono px-2 py-0.5 rounded-full">
                      <b className="animate-pulse">●</b> Undergrad
                    </span>
                  )}

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                    <span className="text-[10px] text-cyan-400 font-mono uppercase bg-cyan-950/20 border border-cyan-500/20 px-2 py-0.5 rounded">
                      {edu.stage}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-white/40 font-mono">
                      <Calendar className="w-3 h-3" /> {edu.duration}
                    </span>
                  </div>

                  <h4 className="text-md font-semibold text-white tracking-tight group-hover:text-cyan-300 transition-colors font-display">
                    {edu.specialization}
                  </h4>
                  <p className="text-xs text-white/70 mb-3 font-sans">{edu.institution}</p>

                  <div className="flex items-center gap-1.5 text-xs font-semibold font-mono text-[#00FF9D] bg-green-950/20 border border-green-500/20 px-3 py-1 rounded-lg w-fit mt-1 mb-3">
                    <Award className="w-3.5 h-3.5 text-green-400" />
                    <span>{edu.performance}</span>
                  </div>

                  <p className="text-xs text-white/50 leading-relaxed font-sans">{edu.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
