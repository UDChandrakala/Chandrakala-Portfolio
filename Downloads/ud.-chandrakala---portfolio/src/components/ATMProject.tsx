import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Shield, Landmark, DollarSign, ListOrdered, Lock, Key, ArrowRight, CornerDownRight, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface Transaction {
  type: 'DEPOSIT' | 'WITHDRAW' | 'PIN_RESET' | 'REGISTRATION';
  amount?: number;
  date: string;
  cardState: string;
}

export function ATMProject() {
  const [atmState, setAtmState] = useState<'IDLE' | 'REGISTERING' | 'LOGGED_IN'>('IDLE');
  
  // Simulated State Database inside standard React hooks
  const [account, setAccount] = useState({
    name: "UD. Chandrakala",
    pin: "2027",
    balance: 50000,
    cardNumber: "4321 0000 9520 8888"
  });

  const [inputPin, setInputPin] = useState('');
  const [regName, setRegName] = useState('');
  const [regPin, setRegPin] = useState('');
  const [regDeposit, setRegDeposit] = useState('1000');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Menu action items state
  const [actionAmount, setActionAmount] = useState('');
  const [newPinVal, setNewPinVal] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([
    { type: 'REGISTRATION', date: '01-Jun-2026', cardState: 'Active Setup' },
    { type: 'DEPOSIT', amount: 50000, date: '03-Jun-2026', cardState: 'Initial Ledger Load' }
  ]);

  const throwError = (msg: string) => {
    setErrorMsg(msg);
    setSuccessMsg('');
    setTimeout(() => setErrorMsg(''), 3000);
  };

  const throwSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setErrorMsg('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleLogin = () => {
    if (inputPin === account.pin) {
      setAtmState('LOGGED_IN');
      setErrorMsg('');
      setInputPin('');
      throwSuccess("Access Granted. Account Decrypted.");
    } else {
      throwError("INVALID_SECURE_PIN. Transaction Terminal Aborted.");
      setInputPin('');
    }
  };

  const handleRegister = () => {
    if (!regName.trim() || regPin.length !== 4 || isNaN(Number(regPin))) {
      throwError("Complete all fields with valid 4-digit PIN.");
      return;
    }
    const parsedBal = Math.max(10, Number(regDeposit) || 0);
    const newCard = `4321 ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`;
    
    setAccount({
      name: regName,
      pin: regPin,
      balance: parsedBal,
      cardNumber: newCard
    });

    setTransactions([
      { type: 'REGISTRATION', date: 'Today', cardState: 'New Card Provisioned' },
      { type: 'DEPOSIT', amount: parsedBal, date: 'Today', cardState: 'Opening balance setup' }
    ]);

    setAtmState('LOGGED_IN');
    setRegName('');
    setRegPin('');
    setRegDeposit('1000');
    throwSuccess(`Created custom client ATM card: ${newCard}`);
  };

  const handleWithdrawal = () => {
    const value = Math.floor(Number(actionAmount));
    if (isNaN(value) || value <= 0) {
      throwError("Identify a authentic non-zero ledger value.");
      return;
    }
    if (value > account.balance) {
      throwError("INSUFFICIENT_FUNDS. Credit ceiling bypassed.");
      return;
    }

    setAccount(prev => ({ ...prev, balance: prev.balance - value }));
    const newTx: Transaction = {
      type: 'WITHDRAW',
      amount: value,
      date: 'Today',
      cardState: 'Debit Handled'
    };
    setTransactions(prev => [newTx, ...prev]);
    setActionAmount('');
    throwSuccess(`Debited value - $${value}. Cash dispatch active.`);
  };

  const handleDeposit = () => {
    const value = Math.floor(Number(actionAmount));
    if (isNaN(value) || value <= 0) {
      throwError("Identify a authentic non-zero ledger value.");
      return;
    }

    setAccount(prev => ({ ...prev, balance: prev.balance + value }));
    const newTx: Transaction = {
      type: 'DEPOSIT',
      amount: value,
      date: 'Today',
      cardState: 'Fund Cleared'
    };
    setTransactions(prev => [newTx, ...prev]);
    setActionAmount('');
    throwSuccess(`Added value: +$${value}. Balance logged.`);
  };

  const handlePinUpdate = () => {
    if (newPinVal.length !== 4 || isNaN(Number(newPinVal))) {
      throwError("New token passcode must consist of 4 integers.");
      return;
    }

    setAccount(prev => ({ ...prev, pin: newPinVal }));
    const newTx: Transaction = {
      type: 'PIN_RESET',
      date: 'Today',
      cardState: 'Pin Token Cleared'
    };
    setTransactions(prev => [newTx, ...prev]);
    setNewPinVal('');
    throwSuccess("Secured Security Code modification completed.");
  };

  const handleLogout = () => {
    setAtmState('IDLE');
    setSuccessMsg('');
    setErrorMsg('');
  };

  return (
    <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-[#7B2FFF] opacity-30 select-none">
        ATM_SECURE_CONTROLLER // MODULE_V1
      </div>

      <div className="flex items-center gap-2 mb-5">
        <Landmark className="w-5 h-5 text-[#7B2FFF]" />
        <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">Simulated Banking & ATM Interface</h3>
      </div>

      <p className="text-xs text-white/60 mb-5 leading-relaxed font-sans">
        Demonstrating OOP structures and secure transactional loops from Chandrakala's Banking Management model. Explore operations via simulated cards.
      </p>

      {/* Main Simulation Sandbox */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Mock Physical ATM Card Details */}
        <div className="md:col-span-5 flex flex-col justify-between bg-gradient-to-br from-indigo-950/70 to-purple-950/70 border border-purple-500/20 rounded-2xl p-5 relative overflow-hidden h-52 shadow-xl shadow-purple-950/15">
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 pointer-events-none" />
          
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-[10px] text-purple-300 font-mono tracking-widest leading-none">MITS COOP SYSTEM</p>
              <h4 className="text-[13px] font-bold text-white tracking-wide mt-1">CHANDRA_PREMIUM</h4>
            </div>
            <Shield className="w-6 h-6 text-[#7B2FFF] fill-[#7B2FFF]/10" />
          </div>

          <div className="my-3 relative z-10">
            <span className="text-white/35 text-[9px] font-mono block">CARD DECRYPTOR LINK</span>
            <code className="text-white font-mono tracking-widest text-sm lg:text-md">
              {account.cardNumber}
            </code>
          </div>

          <div className="flex justify-between items-end relative z-10">
            <div>
              <span className="text-purple-300/40 text-[8px] font-mono block">CARDHOLDER</span>
              <span className="text-[11px] text-white font-semibold font-mono tracking-wide">{account.name}</span>
            </div>
            <div className="text-right">
              <span className="text-purple-300/40 text-[8px] font-mono block">EXPIRES</span>
              <span className="text-[11px] text-white font-mono">06/27</span>
            </div>
          </div>
        </div>

        {/* ATM Screen Interfaces */}
        <div className="md:col-span-7 bg-slate-950/90 rounded-2xl border border-white/5 p-5 relative min-h-52 flex flex-col justify-between font-mono">
          <AnimatePresence mode="wait">
            {/* 1. IDLE SCREEN (PIN INPUT) */}
            {atmState === 'IDLE' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-[10px] text-purple-400">ATM TERMINAL #MITS</span>
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  </div>
                  
                  <div className="pt-3">
                    <p className="text-xs text-white/80">DEFAULT SIMULATION PIN IS: <b className="text-[#00F5FF]">2027</b></p>
                    <p className="text-[10px] text-white/50 mt-1">Please authorize your session by entering your PIN passcode:</p>
                  </div>

                  <div className="mt-4 relative">
                    <span className="absolute left-3.5 top-2 text-white/40"><Lock className="w-4 h-4" /></span>
                    <input
                      type="password"
                      maxLength={4}
                      value={inputPin}
                      onChange={(e) => setInputPin(e.target.value.replace(/\D/g, ''))}
                      placeholder="CARD PASS PIN [4 DIGIT]"
                      className="w-full bg-white/5 text-center text-sm font-mono text-[#00F5FF] tracking-widest pl-10 pr-4 py-2.5 rounded-lg border border-white/10 focus:border-purple-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <button
                    onClick={handleLogin}
                    className="w-full text-xs text-slate-950 bg-[#00F5FF] hover:bg-cyan-400 transition-colors py-2 rounded-lg font-bold"
                  >
                    AUTHORIZE SYSTEM CARD
                  </button>
                  <button
                    onClick={() => setAtmState('REGISTERING')}
                    className="w-full text-center text-[10px] text-white/50 hover:text-white/80 transition-colors py-1"
                  >
                    Or Register Custom Setup & Card &rarr;
                  </button>
                </div>
              </motion.div>
            )}

            {/* 2. REGISTER NEW CARD PIN SCREEN */}
            {atmState === 'REGISTERING' && (
              <motion.div
                key="registering"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                  <span className="text-[10px] text-purple-400">PROVISION NEW CARD</span>
                  <span className="text-[10px] text-white/45">SETUP LEDGERS</span>
                </div>

                <div className="space-y-2.5 pt-1.5">
                  <div>
                    <label className="text-[9px] text-white/55 block mb-1">CLIENT NAME</label>
                    <input
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="e.g. Recruiter Name"
                      className="w-full bg-white/5 text-xs px-3 py-1.5 rounded border border-white/10 text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] text-white/55 block mb-1">NEW PIN (4-DIGIT)</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={regPin}
                        onChange={(e) => setRegPin(e.target.value.replace(/\D/g, ''))}
                        placeholder="e.g. 1234"
                        className="w-full bg-white/5 text-xs text-center px-3 py-1.5 rounded border border-white/10 text-[#00FF9D] tracking-widest focus:outline-none focus:border-purple-500"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] text-white/55 block mb-1">FUND INJECTION ($)</label>
                      <input
                        type="text"
                        value={regDeposit}
                        onChange={(e) => setRegDeposit(e.target.value.replace(/\D/g, ''))}
                        placeholder="1000"
                        className="w-full bg-white/5 text-xs px-3 py-1.5 rounded border border-white/10 text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    onClick={() => {
                      setAtmState('IDLE');
                      setErrorMsg('');
                    }}
                    className="flex-1 text-[10px] hover:bg-white/5 text-white/60 border border-white/10 py-2 rounded transition-colors"
                  >
                    GO BACK
                  </button>
                  <button
                    onClick={handleRegister}
                    className="flex-1 text-[10px] bg-[#00FF9D] text-slate-950 font-bold py-2 rounded hover:bg-green-400 transition-colors"
                  >
                    DEPLOY CUSTOM CARD
                  </button>
                </div>
              </motion.div>
            )}

            {/* 3. LOGGED IN SERVICES CONSOLE */}
            {atmState === 'LOGGED_IN' && (
              <motion.div
                key="logged"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {/* Header Balances */}
                <div className="border-b border-white/5 pb-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-white/40">USER SESSION ACTIVE</span>
                    <button
                      onClick={handleLogout}
                      className="text-[9px] text-red-400 border border-red-500/20 bg-red-500/10 hover:bg-red-400 hover:text-slate-950 px-2 py-0.5 rounded transition-all font-bold"
                    >
                      CLEAR CARD CARD
                    </button>
                  </div>
                  <div className="flex justify-between items-end mt-2">
                    <span className="text-xs text-white/80">{account.name}</span>
                    <span className="text-sm font-semibold text-[#00FF9D] font-mono">${account.balance}</span>
                  </div>
                </div>

                {/* Operations */}
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-2 gap-2">
                    {/* Withdraw or Deposit Panel */}
                    <div className="space-y-2 bg-white/5 p-2 rounded-lg border border-white/5">
                      <span className="text-[9px] text-white/50 block">DEBIT/CREDIT SERVICE</span>
                      <div className="relative">
                        <span className="absolute left-2.5 top-1 text-[10px] text-white/45">$</span>
                        <input
                          type="text"
                          value={actionAmount}
                          onChange={(e) => setActionAmount(e.target.value.replace(/\D/g, ''))}
                          placeholder="Amount"
                          className="w-full bg-white/5 text-xs pl-5 pr-2 py-1.5 rounded focus:outline-none focus:border-purple-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          onClick={handleWithdrawal}
                          className="bg-purple-600 hover:bg-purple-500 text-white text-[9px] py-1 rounded transition-colors font-bold"
                        >
                          DEBIT
                        </button>
                        <button
                          onClick={handleDeposit}
                          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-[9px] py-1 rounded transition-colors font-bold"
                        >
                          CREDIT
                        </button>
                      </div>
                    </div>

                    {/* Security Code Update Pin */}
                    <div className="space-y-2 bg-white/5 p-2 rounded-lg border border-white/5 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] text-white/50 block">RESET CARD PIN TOKEN</span>
                        <input
                          type="password"
                          maxLength={4}
                          value={newPinVal}
                          onChange={(e) => setNewPinVal(e.target.value.replace(/\D/g, ''))}
                          placeholder="4 Integers ONLY"
                          className="w-full bg-white/5 text-xs text-center py-1.5 rounded border border-white/10 text-cyan-400 tracking-wider focus:outline-none"
                        />
                      </div>
                      <button
                        onClick={handlePinUpdate}
                        className="w-full bg-white/10 hover:bg-white/20 text-white text-[9px] py-1 rounded transition-all font-bold"
                      >
                        CONFIRM NEW PIN
                      </button>
                    </div>
                  </div>

                  {/* Transaction feed history */}
                  <div className="space-y-1 text-[9.5px]">
                    <span className="text-white/40 block">TRANSACTIONS LEDGER (PREVIEW)</span>
                    <div className="max-h-16 overflow-y-auto space-y-1 pr-1 border-t border-white/5 pt-1.5">
                      {transactions.map((tx, idx) => (
                        <div key={idx} className="flex justify-between items-center text-white/80">
                          <span className="text-cyan-400">[{tx.type}]</span>
                          <span className="text-white/40">{tx.cardState}</span>
                          <span className={`${tx.type === 'DEPOSIT' || tx.type === 'REGISTRATION' ? 'text-green-400' : 'text-rose-400'}`}>
                            {tx.amount ? `${tx.type === 'DEPOSIT' ? '+' : '-'}$${tx.amount}` : '-'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Feedback logs bar */}
          <div className="relative h-6 mt-3 text-[10px] flex items-center justify-between border-t border-white/5 pt-1.5">
            {errorMsg && (
              <span className="text-rose-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errorMsg}
              </span>
            )}
            {successMsg && (
              <span className="text-[#00FF9D] flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> {successMsg}
              </span>
            )}
            {!errorMsg && !successMsg && (
              <span className="text-white/35 flex items-center gap-1.5">
                <Key className="w-3 h-3 text-[#7B2FFF]" /> System Ready // PIN Authorization Required
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
