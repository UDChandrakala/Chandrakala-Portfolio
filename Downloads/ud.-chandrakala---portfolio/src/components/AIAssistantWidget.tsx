import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, Terminal, Sparkles, User, HelpCircle, ArrowRight, Minimize2, Maximize2 } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export function AIAssistantWidget() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      text: "Greetings! I am Chandrakala's Neural Avatar, an AI assistant loaded with her academic milestones, Plasmid internship data, and coding projects. Select a quick query or prompt me below!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const quickPrompts = [
    { label: 'Academic CGPA', query: 'Tell me about her B.Tech CGPA, intermediate and school performances' },
    { label: 'Skills Galaxy', query: 'What programming languages and AI engineering tools does she use?' },
    { label: 'Plasmid Internship', query: 'What did she do during her AI Internship at Plasmid?' },
    { label: 'Fake News NLP Project', query: 'Explain her Fake News Detection machine learning model' },
    { label: 'Contact Details', query: 'Provide her email address, location and graduation timeline' }
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputVal;
    if (!textToSend.trim() || loading) return;

    if (!customText) {
      setInputVal('');
    }

    // Add user message
    const userMsg: ChatMessage = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: textToSend }),
      });

      if (!response.ok) {
        throw new Error('Network error');
      }

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        sender: 'assistant',
        text: data.text || "I processed that request successfully! How else can I help?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      // Offline fallback already built in server, in case server route fails
      const fallbackReply = "Offline mode active: UD. Chandrakala boasts a remarkable 9.52 B.Tech CGPA, has finished an AI Internship at Plasmid, and specializes in Python, NLP, and Machine Learning. Her contact is ugranamchandrakala23@gmail.com.";
      const botMsg: ChatMessage = {
        sender: 'assistant',
        text: fallbackReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="flex flex-col h-full bg-slate-950/60 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden relative shadow-2xl shadow-cyan-950/25">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900/80 to-indigo-950/80 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-slate-950 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-semibold text-white font-sans tracking-wide">CHANDRA_BOT v2.5</h3>
              <span className="text-[9px] bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/20 font-mono">ACTIVE</span>
            </div>
            <p className="text-[10px] text-white/50 font-mono">Gemini 3.5 LLM Prototyping</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-white/45 hover:text-white/80 transition-colors">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-white/10">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white ${
                msg.sender === 'user' 
                  ? 'bg-purple-600 shadow-md shadow-purple-500/10' 
                  : 'bg-white/10 border border-white/10'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-cyan-400" />}
              </div>

              <div className="space-y-1">
                <div className={`p-3 rounded-2xl text-xs leading-relaxed font-sans ${
                  msg.sender === 'user'
                    ? 'bg-purple-600/20 text-purple-100 border border-purple-500/30 rounded-tr-none'
                    : 'bg-white/5 text-white/90 border border-white/10 rounded-tl-none md:max-w-md'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
                <div className={`text-[9px] text-white/35 font-mono ${msg.sender === 'user' ? 'text-right' : ''}`}>
                  {msg.timestamp}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[80%]">
            <div className="w-7 h-7 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
              <Bot className="w-4 h-4 text-cyan-400 spin-slow" />
            </div>
            <div className="p-3 bg-white/5 border border-white/10 rounded-2xl rounded-tl-none flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Queries */}
      <div className="p-3 bg-slate-900/30 border-t border-white/5">
        <div className="flex items-center gap-1.5 mb-2">
          <HelpCircle className="w-3 h-3 text-cyan-400" />
          <span className="text-[10px] text-white/50 font-mono tracking-wide">QUICK CHANNELS:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((qp, j) => (
            <button
              key={j}
              onClick={() => handleSendMessage(qp.query)}
              disabled={loading}
              className="text-[10.5px] bg-white/5 hover:bg-cyan-500/10 text-white/70 hover:text-cyan-400 border border-white/10 hover:border-cyan-500/20 px-2 py-1 rounded-lg transition-all text-start"
            >
              {qp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/10 bg-slate-950/80 flex items-center gap-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask anything about Chandrakala..."
          className="flex-1 bg-white/5 hover:bg-white/10 focus:bg-white/10 text-white placeholder-white/40 text-xs px-3 py-2.5 rounded-xl border border-white/10 focus:border-cyan-500/40 focus:outline-none transition-all font-sans"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !inputVal.trim()}
          className="p-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl transition-all shadow-md shadow-cyan-500/15 disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
