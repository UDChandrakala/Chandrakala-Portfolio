import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Send, CheckCircle2, ShieldAlert, Wifi, Globe, Copy, Sparkles } from 'lucide-react';

interface SentMail {
  id: string;
  sender: string;
  contact: string;
  content: string;
  timestamp: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [transmissionProgress, setTransmissionProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [transmitting, setTransmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Local persistence layer for feedback messages
  const [inboxRecords, setInboxRecords] = useState<SentMail[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('mits_portfolio_inbox');
      if (stored) {
        setInboxRecords(JSON.parse(stored));
      }
    } catch (_) {}
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ugranamchandrakala23@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const transmitPayload = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || transmitting) return;

    setTransmitting(true);
    setTransmissionProgress(5);
    setStatusText('PACKING COGNITIVE PAYLOAD...');

    // Multi-phase network packet packaging simulation
    setTimeout(() => {
      setTransmissionProgress(28);
      setStatusText('SERIALIZING PROTOBUF RECORDS...');
      
      setTimeout(() => {
        setTransmissionProgress(65);
        setStatusText('RESOLVING DEPLOYMENT ROUTERS...');
        
        setTimeout(() => {
          setTransmissionProgress(95);
          setStatusText('ENCRYPTING MEMORY GRID PAYLOADS...');
          
          setTimeout(() => {
            setTransmissionProgress(100);
            setStatusText('TRANSMISSION COMPLETED SUCCESSFULLY!');
            
            // Build saved record structure
            const newMail: SentMail = {
              id: Date.now().toString(),
              sender: name,
              contact: email,
              content: message,
              timestamp: new Date().toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })
            };

            const updated = [newMail, ...inboxRecords].slice(0, 5);
            setInboxRecords(updated);
            try {
              localStorage.setItem('mits_portfolio_inbox', JSON.stringify(updated));
            } catch (_) {}

            setTimeout(() => {
              setTransmitting(false);
              setTransmissionProgress(0);
              setStatusText('');
              
              // Clear inputs
              setName('');
              setEmail('');
              setMessage('');
            }, 1000);

          }, 600);
        }, 500);
      }, 500);
    }, 400);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Informative Grid */}
      <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative h-full flex flex-col justify-between overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-20 pointer-events-none">
          <Globe className="w-24 h-24 text-cyan-400" />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">Location & Coordinates</h3>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-white/40 font-mono block">PRIMARY COORDINATE MAP</span>
              <p className="text-sm text-white font-semibold">Punganur, Chittoor District,</p>
              <p className="text-xs text-white/60">Andhra Pradesh, India (PIN: 517247)</p>
            </div>

            <div>
              <span className="text-[10px] text-white/40 font-mono block">CAMPUS DESTINATION</span>
              <p className="text-sm text-purple-300">Madanapalle Institute of Technology & Science</p>
              <p className="text-xs text-white/60">CSE (Artificial Intelligence) Lab Wing</p>
            </div>

            <div>
              <span className="text-[10px] text-white/40 font-mono block">EMAIL INTERFACE CHANNELS</span>
              <div className="flex items-center gap-2 mt-1.5">
                <code className="text-xs text-cyan-400 bg-cyan-950/20 border border-cyan-500/20 px-2 py-1 rounded">
                  ugranamchandrakala23@gmail.com
                </code>
                <button
                  onClick={handleCopyEmail}
                  className="p-1 px-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white rounded text-[10px] flex items-center gap-1 transition-all"
                >
                  <Copy className="w-3 h-3" />
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Local Inbox cached feeds inside portfolio */}
        <div className="pt-6 mt-6 border-t border-white/5 space-y-3">
          <span className="text-[10px] text-white/45 font-mono tracking-widest block">POST-TRANSMISSION LOCAL FEED (MAX 2)</span>
          {inboxRecords.length === 0 ? (
            <p className="text-[10px] text-white/30 italic font-mono">No active message threads cached locally yet...</p>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {inboxRecords.slice(0, 2).map((mail) => (
                <div key={mail.id} className="bg-slate-950/60 border border-white/5 rounded-lg p-2.5 text-[10.5px]">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[#00FF9D] font-mono font-bold truncate max-w-[120px]">{mail.sender}</span>
                    <span className="text-white/35 text-[9px] font-mono">{mail.timestamp}</span>
                  </div>
                  <p className="text-white/65 line-clamp-2 italic font-sans">"{mail.content}"</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cyber Transmission Form Section */}
      <div className="lg:col-span-12 xl:col-span-7 bg-slate-950/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-5 select-none">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#00F5FF]" />
            <span className="text-[11px] text-white font-semibold font-mono uppercase tracking-widest">SEND TRANSMISSION DATASET</span>
          </div>
          <div className="flex items-center gap-1.5 text-green-400">
            <Wifi className="w-3.5 h-3.5 animate-pulse" />
            <span className="text-[9px] font-mono tracking-wider">NET_ONLINE</span>
          </div>
        </div>

        <form onSubmit={transmitPayload} className="space-y-4 text-xs font-sans">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] text-white/50 font-mono tracking-wide block mb-1">CONTRACTOR NAME</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Recruiter / HR Name"
                className="w-full bg-slate-950 text-white placeholder-white/30 px-3 py-2.5 rounded-xl border border-white/10 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all"
              />
            </div>
            <div>
              <label className="text-[10px] text-white/50 font-mono tracking-wide block mb-1">TRANSMISSION CHANNEL (EMAIL)</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. contact@company.com"
                className="w-full bg-slate-950 text-white placeholder-white/30 px-3 py-2.5 rounded-xl border border-white/10 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all font-mono"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] text-white/50 font-mono tracking-wide block mb-1">TRANSMISSION SPECIFICATIONS (MESSAGE)</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter message details such as internship offers or interview schedules..."
              className="w-full bg-slate-950 text-white placeholder-white/30 px-3 py-2.5 rounded-xl border border-white/10 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 transition-all leading-relaxed"
            />
          </div>

          {/* Simulated progress diagnostics bar */}
          <AnimatePresence>
            {transmitting && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-1.5"
              >
                <div className="flex justify-between items-center font-mono text-[9px]">
                  <span className="text-cyan-400 animate-pulse">{statusText}</span>
                  <span className="text-white font-bold">{transmissionProgress}%</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full transition-all duration-300"
                    style={{ width: `${transmissionProgress}%` }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={transmitting || !name || !email || !message}
            className="w-full py-3 bg-gradient-to-r from-[#7B2FFF] to-[#00F5FF] hover:from-purple-500 hover:to-cyan-400 text-white focus:outline-none transition-all duration-300 rounded-xl font-semibold tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/35 disabled:opacity-45 h-11 shrink-0"
          >
            <Send className="w-4 h-4 text-white" />
            INJECT TRANSMISSION PAYLOAD
          </button>
        </form>
      </div>
    </div>
  );
}
