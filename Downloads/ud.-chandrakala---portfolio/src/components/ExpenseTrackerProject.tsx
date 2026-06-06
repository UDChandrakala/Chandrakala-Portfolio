import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, PieChart, Landmark, TrendingUp, AlertCircle, Trash2, Plus, Info } from 'lucide-react';

interface Expense {
  id: string;
  category: 'Food' | 'Academics' | 'Travel' | 'Social' | 'Leisure';
  title: string;
  amount: number;
  date: string;
}

export function ExpenseTrackerProject() {
  const [budgetLimit, setBudgetLimit] = useState(15000);
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', category: 'Academics', title: 'ML Textbooks', amount: 3500, date: 'May-25' },
    { id: '2', category: 'Food', title: 'MITS Canteen Lunches', amount: 1500, date: 'May-29' },
    { id: '3', category: 'Travel', title: 'Hostel Shuttle Fee', amount: 1200, date: 'Jun-01' },
    { id: '4', category: 'Social', title: 'Food Distribution Service Grocery', amount: 4000, date: 'Jun-02' }
  ]);

  const [inputTitle, setInputTitle] = useState('');
  const [inputAmount, setInputAmount] = useState('');
  const [inputCategory, setInputCategory] = useState<'Food' | 'Academics' | 'Travel' | 'Social' | 'Leisure'>('Academics');

  const addExpense = () => {
    if (!inputTitle.trim() || !inputAmount || isNaN(Number(inputAmount))) return;
    const value = Math.max(1, Math.round(Number(inputAmount)));
    const newExp: Expense = {
      id: Date.now().toString(),
      category: inputCategory,
      title: inputTitle,
      amount: value,
      date: 'Today'
    };

    setExpenses(prev => [newExp, ...prev]);
    setInputTitle('');
    setInputAmount('');
  };

  const removeExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // Aggregated mathematics
  const totalSpend = expenses.reduce((sum, current) => sum + current.amount, 0);
  const remainingBudget = Math.max(0, budgetLimit - totalSpend);
  const percentage = Math.min(100, Math.round((totalSpend / budgetLimit) * 100));

  // Category aggregates for custom chart elements
  const categorySums = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const categoriesList = ['Academics', 'Food', 'Travel', 'Social', 'Leisure'] as const;

  // Custom visual color mappings
  const categoryMetas: Record<string, { color: string; bg: string; text: string }> = {
    Academics: { color: 'bg-cyan-400', bg: 'bg-cyan-400/10', text: 'text-cyan-400' },
    Food: { color: 'bg-amber-400', bg: 'bg-amber-400/10', text: 'text-amber-400' },
    Travel: { color: 'bg-purple-400', bg: 'bg-purple-400/10', text: 'text-purple-400' },
    Social: { color: 'bg-emerald-400', bg: 'bg-emerald-400/10', text: 'text-emerald-400' },
    Leisure: { color: 'bg-rose-400', bg: 'bg-rose-400/10', text: 'text-rose-400' }
  };

  return (
    <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-[#00FF9D] opacity-30 select-none">
        BUDGET_CALCULATOR_CORE // SHIELD_V4
      </div>

      <div className="flex items-center gap-2 mb-5">
        <Wallet className="w-5 h-5 text-[#00FF9D]" />
        <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">Personal Expense & Analytics Sandbox</h3>
      </div>

      <p className="text-xs text-white/60 mb-6 leading-relaxed font-sans">
        Simulated fiscal data tracking featuring real-time limits, spending category breakdowns, and dynamic ledger mutations.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Input Controls and Quick Add */}
        <div className="lg:col-span-5 bg-slate-950/50 rounded-xl border border-white/5 p-4 space-y-4">
          <div className="text-[10px] text-white/40 font-mono tracking-widest">TRANSACTION REGISTRY</div>

          <div className="space-y-3">
            <div>
              <label className="text-[9px] text-white/55 block mb-1">TRANSACTION MEMO</label>
              <input
                type="text"
                value={inputTitle}
                onChange={(e) => setInputTitle(e.target.value)}
                placeholder="e.g. AWS Academy Cert Voucher"
                className="w-full bg-white/5 text-xs text-white placeholder-white/30 px-3 py-2 rounded-lg border border-white/10 focus:border-emerald-500/40 focus:outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[9px] text-white/55 block mb-1">COST ($)</label>
                <input
                  type="text"
                  value={inputAmount}
                  onChange={(e) => setInputAmount(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 1500"
                  className="w-full bg-white/5 text-xs text-white placeholder-white/30 px-3 py-2 rounded-lg border border-white/10 focus:border-emerald-500/40 focus:outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="text-[9px] text-white/55 block mb-1">CLASSIFICATION</label>
                <select
                  value={inputCategory}
                  onChange={(e) => setInputCategory(e.target.value as any)}
                  className="w-full bg-slate-900 text-xs text-white px-3 py-2 rounded-lg border border-white/10 focus:border-emerald-500/40 focus:outline-none transition-all"
                >
                  <option value="Academics">Academics</option>
                  <option value="Food">Food</option>
                  <option value="Travel">Travel</option>
                  <option value="Social">Social</option>
                  <option value="Leisure">Leisure</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={addExpense}
            disabled={!inputTitle.trim() || !inputAmount}
            className="w-full bg-[#00FF9D] hover:bg-green-400 text-slate-950 font-semibold text-xs py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors disabled:opacity-45"
          >
            <Plus className="w-4 h-4" /> APPEND CURRENT EXPENSE
          </button>

          {/* Budget Limit Configurator */}
          <div className="pt-2 border-t border-white/5">
            <div className="flex justify-between items-center text-[9px] text-white/40 mb-1.5">
              <span>MONTHLY BUDGET CEILING CAP</span>
              <span>${budgetLimit} Limit</span>
            </div>
            <input
              type="range"
              min="5000"
              max="35000"
              step="1000"
              value={budgetLimit}
              onChange={(e) => setBudgetLimit(Number(e.target.value))}
              className="w-full accent-emerald-400 bg-white/10 h-1 rounded-lg outline-none cursor-pointer"
            />
          </div>
        </div>

        {/* Live Charts Indicator and Feed */}
        <div className="lg:col-span-7 space-y-4">
          {/* Key Metrics Display */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
              <span className="text-[9px] text-white/40 font-mono block">LEDGER SPEND</span>
              <span className="text-sm font-bold text-white font-mono">${totalSpend}</span>
            </div>
            <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
              <span className="text-[9px] text-white/40 font-mono block">REMAINING CEIL</span>
              <span className="text-sm font-bold text-[#00FF9D] font-mono">${remainingBudget}</span>
            </div>
            <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
              <span className="text-[9px] text-white/40 font-mono block">CONSUMED %</span>
              <span className="text-sm font-bold text-amber-400 font-mono">{percentage}%</span>
            </div>
          </div>

          {/* Glowing Progress bar */}
          <div className="bg-white/5 rounded-xl border border-white/5 p-4 space-y-2">
            <div className="flex justify-between items-center text-[10px] text-white/50">
              <span className="font-mono text-[9px]">BUDGET CONSOLIDATION BAR</span>
              <span className={`${percentage >= 85 ? 'text-rose-400' : 'text-emerald-400'} font-mono`}>
                {percentage}% Consumed
              </span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-white/10">
              <div 
                className={`h-full transition-all duration-500 rounded-full ${
                  percentage >= 85 ? 'bg-rose-500 shadow-md shadow-rose-400/20' : 
                  percentage >= 65 ? 'bg-amber-400 shadow-md shadow-amber-400/20' : 
                  'bg-emerald-400 shadow-md shadow-emerald-400/20'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          {/* Interactive Categories list meters */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px]">
            {categoriesList.map((cat, idx) => {
              const currentSpend = categorySums[cat] || 0;
              const meta = categoryMetas[cat];
              const ratio = Math.min(100, totalSpend > 0 ? Math.round((currentSpend / totalSpend) * 100) : 0);

              return (
                <div key={idx} className="bg-slate-950/20 shadow border border-white/5 rounded-lg p-2 flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-white/45 truncate select-none">{cat}</span>
                    <span className={`font-mono text-[8.5px] ${meta.text}`}>{ratio}%</span>
                  </div>
                  <div className="text-white font-mono mt-0.5 mb-1.5">${currentSpend}</div>
                  <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <div className={`${meta.color} h-full`} style={{ width: `${ratio}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expenses Record items list */}
          <div className="space-y-1.5 pt-1.5">
            <div className="text-[10px] text-white/45 font-mono">RECORD OF LOCAL DEBITS</div>
            <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1 text-xs">
              <AnimatePresence initial={false}>
                {expenses.length === 0 ? (
                  <div className="text-center py-4 text-white/40 font-mono text-[10px]">
                    No debits logged. Use form above.
                  </div>
                ) : (
                  expenses.map((expense) => {
                    const meta = categoryMetas[expense.category] || { text: 'text-white', bg: 'bg-white/5', color: 'bg-white' };
                    return (
                      <motion.div
                        key={expense.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                        className="flex justify-between items-center bg-slate-950/40 hover:bg-slate-950/60 p-2 rounded-lg border border-white/5 text-white/80 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`${meta.bg} ${meta.text} px-2 py-0.5 rounded text-[8.5px] font-mono`}>
                            {expense.category}
                          </span>
                          <span className="font-sans font-medium text-[11.5px] tracking-tight">{expense.title}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[11px] font-bold text-white">${expense.amount}</span>
                          <button
                            onClick={() => removeExpense(expense.id)}
                            className="text-white/30 hover:text-rose-400 p-1 rounded-md hover:bg-rose-500/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
