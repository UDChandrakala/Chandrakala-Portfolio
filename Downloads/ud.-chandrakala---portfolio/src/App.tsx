import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, Cpu, Award, BookOpen, GraduationCap, Code, Layers, Sparkles, Send, 
  Github, Linkedin, Mail, MapPin, Search, Calendar, ChevronRight, Download, 
  User, CheckCircle2, AlertTriangle, FileText, Smartphone, Globe, Copy, Menu, X, Terminal, Clock, Star,
  TerminalSquare, Shield, HelpCircle, HardDrive, Gamepad2, Settings, ExternalLink, Activity, Play, Volume2, VolumeX, Eye, ArrowRight, CornerDownRight, Database, Disc, List, Filter
} from 'lucide-react';

import { AIParticleBackground } from './components/AIParticleBackground';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { EducationTimeline } from './components/EducationTimeline';
import { FakeNewsProject } from './components/FakeNewsProject';
import { ATMProject } from './components/ATMProject';
import { ExpenseTrackerProject } from './components/ExpenseTrackerProject';
import { SkillsGalaxy } from './components/SkillsGalaxy';
import { ContactSection } from './components/ContactSection';

import { 
  EDUCATION_DATA, 
  SKILLS_DATA, 
  PROJECTS_DATA, 
  CERTIFICATIONS_DATA, 
  ACHIEVEMENTS_DATA,
  ProjectItem
} from './types';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('ALLOCATING COGNITIVE ARRAYS...');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showNotification, setShowNotification] = useState(false);
  const [currentTime, setCurrentTime] = useState('2026-06-05 04:30:00 UTC');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Stats Counters state for animation on load
  const [stats, setStats] = useState({ cgpa: 0, projects: 0, certs: 0, intermediate: 0 });

  // Project Filter categories
  const [projectFilter, setProjectFilter] = useState<'ALL' | 'AI' | 'FINTECH' | 'OTHERS'>('ALL');
  const [selectedProjectSandbox, setSelectedProjectSandbox] = useState<string | null>('fake-news');

  // E-Commerce project custom sandbox state
  const [ecoCart, setEcoCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: '1', name: 'NVIDIA H100 GPU core module', price: 350, qty: 1 },
    { id: '2', name: 'Plasmid Cognitive NLP Chip', price: 180, qty: 1 },
    { id: '3', name: 'MITS Quantum Neural Accelerator', price: 420, qty: 0 }
  ]);
  const [ecoVoucher, setEcoVoucher] = useState('');
  const [ecoDiscount, setEcoDiscount] = useState(0);
  const [ecoReceipt, setEcoReceipt] = useState<any>(null);

  // School Database project custom sandbox state
  const [schoolDbResults, setSchoolDbResults] = useState<any[] | null>(null);
  const [schoolDbQuery, setSchoolDbQuery] = useState('');

  // Tambola project custom sandbox state
  const [tambolaTicket, setTambolaTicket] = useState<number[][] | null>(null);
  const [drawnTambolaBalls, setDrawnTambolaBalls] = useState<number[]>([]);
  const [currentTambolaBall, setCurrentTambolaBall] = useState<number | null>(null);

  // Book Management System project state
  const [contactSearch, setContactSearch] = useState('');
  const sampleContacts = [
    { name: 'MITS Academic Administration Office', cell: '+91 85712 12345', email: 'mits@mits.ac.in', category: 'College' },
    { name: 'Plasmid Artificial Development Hub', cell: '+91 44223 99881', email: 'internships@plasmid.ai', category: 'Internship' },
    { name: 'German NPTEL Education Board', cell: 'N/A', email: 'nptel@iitm.ac.in', category: 'Certifications' },
    { name: 'UD. Chandrakala Core Channel', cell: '+91 Verified Client', email: 'ugranamchandrakala23@gmail.com', category: 'Personal' }
  ];

  // Typing animation title array
  const titles = ["AI Engineer", "Python Developer", "Future Software Engineer", "Computer Science Undergrad"];
  const [titleIdx, setTitleIdx] = useState(0);
  const [titleText, setTitleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(100);

  // Synchronize dynamic time updates in UTC
  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'UTC'
      };
      const formatted = now.toLocaleString('sv-SE', options).replace(',', '') + ' UTC';
      setCurrentTime(formatted);
    }, 1000);

    return () => clearInterval(clockInterval);
  }, []);

  // Cyber shell booting process timing loader
  useEffect(() => {
    const loadingTexts = [
      'ALLOCATING COGNITIVE ARRAYS...',
      'BOOTING THREE.JS NEURAL PARTICLES...',
      'LOADING PLASMID AI CODES...',
      'ESTABLISHING DURABLE GRAPH INTERFACES...',
      'SYSTEMS DEPLOYED SUCCESSFULLY!'
    ];

    let currentStep = 0;
    const loaderInterval = setInterval(() => {
      if (currentStep < loadingTexts.length - 1) {
        currentStep++;
        setLoadingText(loadingTexts[currentStep]);
      } else {
        clearInterval(loaderInterval);
        setLoading(false);
        // Trigger statistics animation increment counter
        triggerStatsCounters();
        setTimeout(() => setShowNotification(true), 2000);
      }
    }, 350);

    return () => clearInterval(loaderInterval);
  }, []);

  const triggerStatsCounters = () => {
    let cgpaVal = 0;
    let projVal = 0;
    let certVal = 0;
    let interVal = 0;

    const interval = setInterval(() => {
      let updated = false;
      if (cgpaVal < 9.52) {
        cgpaVal = parseFloat((cgpaVal + 0.32).toFixed(2));
        if (cgpaVal > 9.52) cgpaVal = 9.52;
        updated = true;
      }
      if (projVal < 8) {
        projVal++;
        updated = true;
      }
      if (certVal < 5) {
        certVal++;
        updated = true;
      }
      if (interVal < 98.6) {
        interVal += 3.5;
        if (interVal > 98.6) interVal = 98.6;
        updated = true;
      }

      setStats({
        cgpa: cgpaVal,
        projects: projVal,
        certs: certVal,
        intermediate: parseFloat(interVal.toFixed(1))
      });

      if (!updated) {
        clearInterval(interval);
      }
    }, 30);
  };

  // Typist utility handling loop
  useEffect(() => {
    let handle = setTimeout(() => {
      const fullTxt = titles[titleIdx];
      if (!isDeleting) {
        setTitleText(fullTxt.substring(0, titleText.length + 1));
        setTypeSpeed(100);
        if (titleText === fullTxt) {
          setIsDeleting(true);
          setTypeSpeed(2000); // Wait on full text
        }
      } else {
        setTitleText(fullTxt.substring(0, titleText.length - 1));
        setTypeSpeed(45);
        if (titleText === '') {
          setIsDeleting(false);
          setTitleIdx((prev) => (prev + 1) % titles.length);
          setTypeSpeed(400); // Delay before next text
        }
      }
    }, typeSpeed);

    return () => clearTimeout(handle);
  }, [titleText, isDeleting, titleIdx]);

  // Voice Assistant Synthesis briefings
  const handleToggleVoiceBrief = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        const introText = "Hello! Welcome to the futuristic digital universe of UD. Chandrakala. She is a computer science and artificial intelligence student at Madanapalle Institute on a stellar 9.52 CGPA path. She completed a valuable machine learning internship with Plasmid Systems Dev team, building real NLP preprocess tokenizations. Tap into her eight python demos, customized chatbots, and verified certifications.";
        const utterance = new SpeechSynthesisUtterance(introText);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      alert("Voice synthesis is unavailable on this browser setup.");
    }
  };

  const handleCopyEmailAddress = () => {
    navigator.clipboard.writeText('ugranamchandrakala23@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Custom e-commerce order math
  const calculateEcoInvoice = () => {
    let totalNormal = ecoCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discAmt = 0;
    if (ecoVoucher.toUpperCase() === 'CHANDRA_CGPA') {
      discAmt = totalNormal * 0.95;
      setEcoDiscount(95);
    } else if (ecoVoucher.toUpperCase() === 'PLASMID_AI') {
      discAmt = totalNormal * 0.50;
      setEcoDiscount(50);
    } else {
      setEcoDiscount(0);
    }

    const netVal = totalNormal - discAmt;
    const vatTex = netVal * 0.18;
    const finalSum = netVal + vatTex;

    setEcoReceipt({
      serial: 'INV-' + Math.floor(100000 + Math.random() * 900000),
      subtotal: totalNormal.toFixed(2),
      discount: discAmt.toFixed(2),
      vat: vatTex.toFixed(2),
      totalPrice: finalSum.toFixed(2),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      cart: [...ecoCart.filter(it => it.qty > 0)]
    });
  };

  // Custom School DBMS queries execution simulation
  const runPresetQuery = (queryType: string) => {
    setSchoolDbQuery(queryType);
    if (queryType === 'CGPA_HIGHLIGHTS') {
      setSchoolDbResults([
        { StudentID: 'MITS-AI-01', Name: 'UD. Chandrakala', Class: 'CSE (AI)', CGPA: '9.52', Status: 'Outstanding' },
        { StudentID: 'MITS-AI-04', Name: 'Prasad Roy', Class: 'CSE (AI)', CGPA: '9.13', Status: 'Class Top' },
        { StudentID: 'MITS-AI-12', Name: 'Neha Reddy', Class: 'CSE (AI)', CGPA: '9.02', Status: 'Excellent' }
      ]);
    } else if (queryType === 'ENROLLED_COURSES') {
      setSchoolDbResults([
        { CourseID: 'CSE-301', Title: 'Natural Language Processing', Department: 'AI', Teacher: 'Dr. Subramanian' },
        { CourseID: 'CSE-304', Title: 'Relational Database Schema', Department: 'CS', Teacher: 'Prof. Anitha' },
        { CourseID: 'CSE-305', Title: 'Machine Learning Classifiers', Department: 'AI', Teacher: 'Dr. Rao' }
      ]);
    } else {
      // Direct statistics count joins
      setSchoolDbResults([
        { Department: 'Artificial Intelligence', ActiveStudentCount: '120', HighPerformersCount: '48' },
        { Department: 'Software Engineering', ActiveStudentCount: '240', HighPerformersCount: '62' }
      ]);
    }
  };

  // Dynamic Tambola ticket builder
  const generateTambolaGrid = () => {
    // Generate valid columns 
    const ticket = Array(3).fill(null).map(() => Array(9).fill(0));
    // Simple mock structured allocation fulfilling cols constraints with 15 random numbers
    let count = 0;
    while (count < 15) {
      const row = Math.floor(Math.random() * 3);
      const col = Math.floor(Math.random() * 9);
      if (ticket[row][col] === 0) {
        // Set column range numbers
        const baseNum = col * 10 + 1;
        const num = baseNum + Math.floor(Math.random() * 9);
        // check flat grid contains
        if (!ticket.flat().includes(num)) {
          ticket[row][col] = num;
          count++;
        }
      }
    }
    setTambolaTicket(ticket);
    setDrawnTambolaBalls([]);
    setCurrentTambolaBall(null);
  };

  // Tambola caller ball drawer helper
  const drawTambolaBall = () => {
    if (drawnTambolaBalls.length >= 90) return;
    let nextBall;
    do {
      nextBall = Math.floor(Math.random() * 90) + 1;
    } while (drawnTambolaBalls.includes(nextBall));

    setDrawnTambolaBalls(prev => [...prev, nextBall]);
    setCurrentTambolaBall(nextBall);
  };

  // Book Management System index selector function
  const filteredContacts = sampleContacts.filter(c => 
    c.name.toLowerCase().includes(contactSearch.toLowerCase()) || 
    c.category.toLowerCase().includes(contactSearch.toLowerCase())
  );

  // Projects filtering map
  const activeFilteredProjects = PROJECTS_DATA.filter((proj) => {
    if (projectFilter === 'ALL') return true;
    if (projectFilter === 'AI') return proj.id === 'ai-chatbot';
    if (projectFilter === 'FINTECH') return proj.id === 'banking-atm' || proj.id === 'expense-tracker' || proj.id === 'mini-ecommerce';
    // OTHERS covers only Book Management System
    return proj.id === 'contact-book';
  });

  return (
    <div className="min-h-screen bg-[#050816] text-[#e2e8f0] relative overflow-x-hidden font-sans selection:bg-[#00F5FF]/30 selection:text-white">
      
      {/* GLOWING ORBS GRADIENT BACKGROUND LAYER */}
      <div className="absolute top-[20%] left-[-15%] w-[600px] h-[600px] bg-[#7B2FFF]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[25%] right-[-15%] w-[600px] h-[600px] bg-[#00F5FF]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[60%] left-[30%] w-[500px] h-[500px] bg-[#00FF9D]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* 3D PARTICLE UNIVERSE */}
      <div className="absolute inset-0 z-0 opacity-70 pointer-events-none">
        <AIParticleBackground />
      </div>

      {/* Scanning HUD grid matrix line */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.08)_50%),linear-gradient(90deg,rgba(0,245,255,0.012),rgba(123,47,255,0.008),rgba(0,255,157,0.012))] bg-[length:100%_4px,3px_100%] opacity-20" />

      {/* INTRODUCTORY CINEMATIC BOOTING SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 bg-[#02040a] z-50 flex flex-col items-center justify-center p-6"
          >
            <div className="w-full max-w-md bg-slate-950 border border-cyan-500/20 rounded-2xl p-6 text-center space-y-4 relative shadow-2xl overflow-hidden">
              {/* Core scanning flash */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent w-full h-12 animate-bounce" />
              
              <Cpu className="w-12 h-12 text-[#00F5FF] mx-auto animate-spin-slow mb-2" />
              <div className="space-y-1">
                <h3 className="font-mono text-cyan-400 font-bold tracking-widest text-sm uppercase">INIT CHANDRA_UNIVERSE_SYS</h3>
                <p className="text-[10px] text-white/50 font-mono tracking-wide">SECURE_DURABLE_CONNECTION_LOG_MITS_SERVER</p>
              </div>

              {/* Status stream panel */}
              <div className="bg-[#030612] p-3 rounded-xl border border-white/5 text-[9.5px] font-mono text-[#00FF9D] text-left min-h-16 flex items-center justify-center">
                <span className="animate-pulse">{loadingText}</span>
              </div>

              {/* Dynamic bar */}
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-white/5 relative">
                <div className="bg-gradient-to-r from-[#00F5FF] to-[#7B2FFF] h-full rounded-full animate-[pulse_1.5s_infinite]" style={{ width: '100%' }} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION NOTIFICATION IN CORNER */}
      <AnimatePresence>
        {showNotification && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 30, x: 30 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-slate-900/90 backdrop-blur-xl border border-[#00F5FF]/35 rounded-2xl p-4 shadow-2xl font-sans"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-[12px] font-bold text-white tracking-wide font-mono">CHANDRA_AVATAR LOG</h5>
                  <p className="text-[10.5px] text-white/70 leading-relaxed mt-0.5">
                    "I speak English and Telugu! Click the <b>Voice Briefing</b> icon in the header bar for an instant profile overview!"
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setShowNotification(false)}
                className="text-white/40 hover:text-white/80 p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ULTRA-MODERN FLOATING NAVIGATION HEADER */}
      <header className="sticky top-4 z-40 max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="bg-[#050816]/65 backdrop-blur-xl border border-white/10 rounded-2xl p-3 flex justify-between items-center shadow-lg shadow-black/40">
          
          {/* Brand identity logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7B2FFF] via-[#00F5FF] to-[#00FF9D] p-[1.5px] flex items-center justify-center">
              <div className="w-full h-full bg-[#050816] rounded-[10px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-[#00F5FF] animate-pulse" />
              </div>
            </div>
            <div>
              <span className="text-white font-mono tracking-wider font-bold text-xs sm:text-sm block">CHANDRAKALA // AI</span>
              <span className="text-[8px] sm:text-[9px] text-[#00FF9D] font-mono block leading-none tracking-widest font-semibold">PORTFOLIO.OS v3.0</span>
            </div>
          </div>

          {/* Core scroll anchor triggers */}
          <div className="hidden lg:flex items-center gap-1 text-[11px] font-mono font-bold tracking-wider">
            {['about', 'timeline', 'skills', 'lab', 'projects', 'certifications', 'contact'].map((sect) => (
              <a 
                key={sect}
                href={`#${sect}`}
                className={`px-3 py-1.5 rounded-lg border border-transparent transition-all hover:bg-white/5 hover:text-[#00F5FF] ${
                  activeSection === sect ? 'bg-[#00F5FF]/10 text-[#00F5FF] border-[#00F5FF]/20' : 'text-white/60'
                }`}
                onClick={() => setActiveSection(sect)}
              >
                {sect.toUpperCase()}
              </a>
            ))}
          </div>

          {/* Interactive controls */}
          <div className="flex items-center gap-2 font-mono sm:gap-3">
            {/* UTC visual tracker */}
            <div className="hidden md:flex items-center gap-1.5 border border-white/5 bg-white/5 px-2.5 py-1.5 rounded-xl text-[10px]">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>{currentTime}</span>
            </div>

            {/* Voice helper button */}
            <button
              onClick={handleToggleVoiceBrief}
              className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-center relative group ${
                isSpeaking 
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                  : 'border-white/10 bg-white/5 text-cyan-400 hover:border-cyan-400/30'
              }`}
              title="Toggle Audio Briefing Narration"
            >
              {isSpeaking ? (
                <>
                  <Volume2 className="w-4 h-4 animate-bounce" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
                </>
              ) : (
                <VolumeX className="w-4 h-4 text-white/70" />
              )}
              <span className="hidden sm:inline text-[9.5px] font-bold ml-1.5 pr-0.5">VOICE_ASSISTANT</span>
            </button>

            {/* Action launcher */}
            <a
              href="#contact"
              className="bg-gradient-to-r from-[#00F5FF] to-[#7B2FFF] text-slate-950 hover:opacity-90 font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-cyan-500/10 flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">TRANSMIT_EMAIL</span>
            </a>
          </div>

        </nav>
      </header>

      {/* MAIN CONTAINER STREAM */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-16 relative z-20">

        {/* ==================================== SECTION 1: HERO CONTAINER ==================================== */}
        <section id="home" className="pt-8 pb-4 min-h-[85vh] flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Visual Intro description column (7 columns width) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Dynamic badge indicator */}
              <div className="inline-flex items-center gap-2 bg-[#00FF57]/5 border border-[#00FF57]/20 px-3 py-1 rounded-full text-[10px] tracking-widest font-mono text-[#00FF57] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00FF57] animate-ping" />
                Verified CGPA: 9.52
              </div>

              {/* Major Display Name */}
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white leading-[1.1]">
                  UD. <span className="bg-gradient-to-r from-[#00F5FF] via-cyan-400 to-[#7B2FFF] bg-clip-text text-transparent drop-shadow-sm">Chandrakala</span>
                </h1>
                
                {/* Typing animator subtitles */}
                <div className="h-8 font-mono text-[#00FF9D] text-sm sm:text-base md:text-md flex items-center">
                  <span>&gt; {titleText}</span>
                  <span className="w-1.5 h-4 bg-[#00FF9D] ml-1.5 animate-pulse" />
                </div>
              </div>

              {/* Core description text */}
              <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl font-sans">
                Computer Science & Engineering student with a strong focus on Software Engineering, Database Systems, 
                Machine Learning algorithms, and NLP pipelines. Passionate about writing clean, reliable code 
                and solving practical algorithmic problems.
              </p>

              {/* Standard bio button cluster */}
              <div className="flex flex-wrap gap-3 pt-3">
                <a
                  href="#projects"
                  className="bg-[#00F5FF]/10 text-[#00F5FF] hover:bg-[#00F5FF]/20 border border-[#00F5FF]/30 hover:border-[#00F5FF]/60 px-5 py-3 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  EXPLORE 8+ DEMOS
                </a>
                
                <a
                  href="mailto:ugranamchandrakala23@gmail.com"
                  className="bg-[#7B2FFF]/10 text-purple-300 hover:bg-[#7B2FFF]/20 border border-[#7B2FFF]/30 hover:border-[#7B2FFF]/60 px-5 py-3 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  EMAIL ME
                </a>

                <div className="flex items-center gap-2 ml-1">
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-white/5 border border-white/10 rounded-xl hover:text-[#00F5FF] hover:border-cyan-400/30 transition-all text-white/70"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-white/5 border border-white/10 rounded-xl hover:text-[#00FF9D] hover:border-[#00FF9D]/30 transition-all text-white/70"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Visual mini features indicator */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 mt-4 max-w-lg text-xs font-mono">
                <div>
                  <span className="text-white/40 block">CURRENT COURSE</span>
                  <span className="text-white font-bold font-mono">B.Tech CSE (AI)</span>
                </div>
                <div>
                  <span className="text-white/40 block">GRADUATION</span>
                  <span className="text-white font-bold font-mono">Mid 2027</span>
                </div>
                <div>
                  <span className="text-white/40 block">IP ADDR GATEWAY</span>
                  <span className="text-[#00F5FF] font-bold font-mono">Port 3000 Ingress</span>
                </div>
              </div>

            </div>

            {/* Immersive chatbot container column (5 columns width) */}
            <div className="lg:col-span-5 h-[480px] w-full min-w-0">
              <AIAssistantWidget />
            </div>

          </div>
        </section>

        {/* ==================================== CORE STATS COUNTER BAR ==================================== */}
        <section className="bg-gradient-to-r from-slate-950 via-slate-950/80 to-indigo-950/20 border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-[120px] leading-none opacity-5 hover:opacity-10 pointer-events-none select-none font-sans">
            🤖
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-[10px] text-[#00F5FF] font-mono tracking-widest font-bold uppercase">B.Tech CGPA</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-display">{stats.cgpa.toFixed(2)}</div>
              <p className="text-[10px] text-white/40">Out of 10.0 scale</p>
            </div>
            <div className="space-y-1 border-l border-white/5">
              <div className="text-[10px] text-[#00FF9D] font-mono tracking-widest font-bold uppercase">Python/ML Projects</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-display">{stats.projects}+ Demos</div>
              <p className="text-[10px] text-white/40">Fully operational</p>
            </div>
            <div className="space-y-1 border-l border-white/5">
              <div className="text-[10px] text-purple-400 font-mono tracking-widest font-bold uppercase">NPTEL Achievements</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-display">{stats.certs} Creds</div>
              <p className="text-[10px] text-white/40">Elite & Silver scoreboards</p>
            </div>
            <div className="space-y-1 border-l border-white/5 col-span-2 md:col-span-1 border-t md:border-t-0 pt-4 md:pt-0">
              <div className="text-[10px] text-pink-400 font-mono tracking-widest font-bold uppercase">Intermediate Score</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-display">{stats.intermediate}%</div>
              <p className="text-[10px] text-white/40">MPC State Board</p>
            </div>
            <div className="space-y-1 border-l border-white/5 col-span-2 md:col-span-1 border-t md:border-t-0 pt-4 md:pt-0">
              <div className="text-[10px] text-yellow-400 font-mono tracking-widest font-bold uppercase">AI Intern Role</div>
              <div className="text-sm font-mono mt-2 font-bold text-yellow-300">PLASMID SYSTEMS</div>
              <p className="text-[10px] text-white/40">NLP Processing</p>
            </div>
          </div>
        </section>

        {/* ==================================== SECTION 2: ABOUT ME ==================================== */}
        <section id="about" className="space-y-6">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#00F5FF]" />
            <h2 className="text-lg font-mono font-bold uppercase tracking-wider text-white">01 // Profile Summary</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Background block */}
            <div className="md:col-span-7 bg-[#050816]/60 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-white font-display">Academic & Professional Summary</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                I am a focused computer science student emphasizing artificial intelligence research. Currently 
                completing my undergraduate degree at Madanapalle Institute of Technology & Science (MITS), 
                where I maintain a cumulative CGPA of 9.52.
              </p>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                Computer Science and Engineering (AI) student with skills in Python, Java, and software development. Seeking 
                opportunities to apply technical knowledge and contribute to innovative projects.
              </p>
              <button 
                onClick={handleCopyEmailAddress}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-[10.5px] px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    COPIED ugranamchandrakala23@gmail.com!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#00F5FF]" />
                    COPY OFFICIAL EMAILペイロード
                  </>
                )}
              </button>
            </div>

            {/* Micro details grid cards (5 columns) */}
            <div className="md:col-span-5 grid grid-cols-1 gap-4">
              <div className="p-5 bg-gradient-to-tr from-purple-950/10 to-indigo-950/20 border border-white/5 rounded-2xl space-y-2">
                <span className="text-[9.5px] font-mono text-purple-400 tracking-widest font-bold block uppercase">Technical Focus</span>
                <p className="text-xs font-semibold text-white">Predictive Classifiers & Datasets Normalization</p>
                <p className="text-[10px] text-white/50 leading-relaxed font-mono">
                  Optimizing gradient borders, structured query optimization, ER relational integrity, and dictionary indexes.
                </p>
              </div>

              <div className="p-5 bg-gradient-to-tr from-cyan-950/10 to-blue-950/20 border border-white/5 rounded-2xl space-y-2">
                <span className="text-[9.5px] font-mono text-[#00F5FF] tracking-widest font-bold block uppercase">Social Volunteerism</span>
                <p className="text-xs font-semibold text-white">Food Distribution Network Coordinator</p>
                <p className="text-[10px] text-white/50 leading-relaxed font-mono">
                  Managed regional distribution routes and supply grids supporting vulnerable families in Andhra Pradesh.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================== SECTION 3: EDUCATION TIMELINE ==================================== */}
        <section id="timeline" className="space-y-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#7B2FFF]" />
            <h2 className="text-lg font-mono font-bold uppercase tracking-wider text-white">02 // Scholastic Roadmap</h2>
          </div>

          <div className="bg-[#050816]/40 border border-white/10 rounded-2xl p-6">
            <p className="text-[11px] text-white/50 font-mono tracking-wide mb-6">
              VERIFIED CHRONOLOGY LOGS // ANDHRA PRADESH DEV STATE BOARDS
            </p>
            <EducationTimeline />
          </div>
        </section>

        {/* ==================================== SECTION 4: SKILLS GALAXY ==================================== */}
        <section id="skills" className="space-y-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#00FF9D]" />
            <h2 className="text-lg font-mono font-bold uppercase tracking-wider text-white">03 // Proficiencies Galaxy</h2>
          </div>

          <div className="bg-[#050816]/45 border border-white/10 rounded-2xl p-6">
            <p className="text-[11px] text-white/50 font-mono tracking-wide mb-6">
              SKILLS FILTERS // DIRECT COGNITIVE ASSESSMENT RATINGS
            </p>
            <SkillsGalaxy />
          </div>
        </section>

        {/* ==================================== SECTION 5: INTERNSHIP EXPERIENCE ==================================== */}
        <section id="lab" className="space-y-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#00F5FF]" />
            <h2 className="text-lg font-mono font-bold uppercase tracking-wider text-white">04 // AI Industrial Experience</h2>
          </div>

          <div className="bg-gradient-to-br from-slate-950 to-indigo-950/30 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 text-[150px] leading-none opacity-[0.02] select-none pointer-events-none font-sans font-extrabold text-white">
              AI_INTERN
            </div>
            
            <div className="max-w-4xl space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] bg-[#00FF9D]/15 text-[#00FF9D] px-2.5 py-1 rounded font-mono uppercase tracking-wider font-semibold">Plasmid Systems</span>
                <span className="text-[10px] text-white/40 font-mono bg-white/5 px-2.5 py-1 rounded">Jun 2025 - Aug 2025</span>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-white tracking-wide font-display">Artificial Intelligence Intern</h3>
                <span className="text-[11px] text-[#00F5FF]/80 font-mono block mt-1">RESEARCH & NATURAL LANGUAGE PROCESSING PIPELINES</span>
              </div>
              
              <ul className="space-y-3 text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-mono mt-1">•</span>
                  <span>Programmed prediction models extracting relative headlines arrays with Scikit-Learn tools.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-mono mt-1">•</span>
                  <span>Calculated lemmatizations and token arrays using Pandas, NumPy, and Natural Language Toolkit.</span>
                </li>
              </ul>
              
              <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-xs leading-relaxed text-purple-300 font-mono max-w-3xl">
                [SYSTEM_COMPILED]: Executed tokenizers across 15,000+ distinct news articles with reliable accuracy convergence.
              </div>
            </div>
          </div>
        </section>

        {/* ==================================== SECTION 6: PROJECTS REGISTRY & SANDBOX ==================================== */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <TerminalSquare className="w-5 h-5 text-amber-500 animate-pulse" />
              <h2 className="text-lg font-mono font-bold uppercase tracking-wider text-white">05 // Project Cosmos Sandbox</h2>
            </div>

            {/* Filter Dock */}
            <div className="flex items-center gap-1.5 self-start md:self-auto bg-slate-950 p-1 rounded-xl border border-white/5 font-mono text-[9px] sm:text-[10px]">
              <button 
                onClick={() => { setProjectFilter('ALL'); setSelectedProjectSandbox('fake-news'); }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  projectFilter === 'ALL' ? 'bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20' : 'text-white/40 hover:text-white'
                }`}
              >
                ALL [8]
              </button>
              <button 
                onClick={() => { setProjectFilter('AI'); setSelectedProjectSandbox('ai-chatbot'); }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  projectFilter === 'AI' ? 'bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20' : 'text-white/40 hover:text-white'
                }`}
              >
                AI [1]
              </button>
              <button 
                onClick={() => { setProjectFilter('FINTECH'); setSelectedProjectSandbox('banking-atm'); }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  projectFilter === 'FINTECH' ? 'bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20' : 'text-white/40 hover:text-white'
                }`}
              >
                FINTECH [3]
              </button>
              <button 
                onClick={() => { setProjectFilter('OTHERS'); setSelectedProjectSandbox('contact-book'); }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  projectFilter === 'OTHERS' ? 'bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20' : 'text-white/40 hover:text-white'
                }`}
              >
                ADMIN & LOGIC [1]
              </button>
            </div>
          </div>

          {/* PROJECT EXPLAINER GRID HEADER */}
          <p className="text-[11px] text-white/50 font-mono tracking-wide">
            CLICK ON ANY PROJECT ROW TO AUDIT THE FULL SPECIFICATION OR LAUNCH ITS LIVE COGNITIVE PLAYGROUND INTERACTIVE DEMO IN THE CO-WORKSPACE.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* List left side (5 columns) */}
            <div className="lg:col-span-5 space-y-3">
              {activeFilteredProjects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProjectSandbox(proj.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex justify-between items-center group relative overflow-hidden ${
                    selectedProjectSandbox === proj.id 
                      ? 'bg-slate-900 border-[#00F5FF]/45 shadow-lg shadow-cyan-500/5' 
                      : 'bg-[#050816]/75 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="space-y-1 pr-2">
                    <span className="text-[9px] font-mono text-[#00FF57] tracking-wider uppercase">{proj.category}</span>
                    <h4 className="text-xs font-semibold text-white group-hover:text-[#00F5FF] transition-all font-display">{proj.title}</h4>
                    <p className="text-[10px] text-white/50 leading-relaxed font-sans line-clamp-1">{proj.description}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                    selectedProjectSandbox === proj.id ? 'text-[#00F5FF] translate-x-1' : 'text-white/30'
                  }`} />
                </button>
              ))}
            </div>

            {/* Sandboxed workspace right/interactive panels (7 columns) */}
            <div className="lg:col-span-7 bg-slate-950/70 border border-white/10 rounded-3xl overflow-hidden min-h-[464px] relative flex flex-col">
              
              {/* Sandbox Tab header display */}
              <div className="p-4 bg-slate-950 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 select-none">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[9.5px] font-mono text-[#00F5FF] tracking-wider font-bold">
                    {selectedProjectSandbox 
                      ? selectedProjectSandbox.replace(/-/g, '_').toUpperCase() + '_SYS' 
                      : ''}
                  </span>
                </div>
                <span className="text-[8.5px] text-white/40 font-mono">SANDBOX ACTIVE</span>
              </div>

              {/* Dynamic Sandbox Workspace core controller selection */}
              <div className="p-5 flex-1 flex flex-col justify-center">
                <AnimatePresence mode="wait">

                  {/* FAKE NEWS ML CLASSIFIER DEMO (using imported component) */}
                  {selectedProjectSandbox === 'fake-news' && (
                    <motion.div 
                      key="fake-news-sandbox"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <FakeNewsProject />
                    </motion.div>
                  )}

                  {/* BANKING ATM SIMULATOR DEMO (using imported component) */}
                  {selectedProjectSandbox === 'banking-atm' && (
                    <motion.div 
                      key="banking-atm-sandbox"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <ATMProject />
                    </motion.div>
                  )}

                  {/* ACCOUNT LEDGER AUDITOR DEMO (using imported component) */}
                  {selectedProjectSandbox === 'expense-tracker' && (
                    <motion.div 
                      key="expense-tracker-sandbox"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <ExpenseTrackerProject />
                    </motion.div>
                  )}

                  {/* MINI E-COMMERCE CUSTOM SANDBOX */}
                  {selectedProjectSandbox === 'mini-ecommerce' && (
                    <motion.div 
                      key="mini-ecommerce-sandbox"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="bg-[#02040a]/40 p-4 rounded-xl border border-white/5">
                        <span className="text-[8px] bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded font-mono font-semibold">ECO_CART_SCHEMA</span>
                        <h4 className="text-xs font-bold text-white mt-1.5 font-display">Custom Order Process Calculator</h4>
                        <p className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5">
                          Calculates detailed invoices dynamically based on structural transactional schemas. Modify amounts below:
                        </p>

                        <div className="space-y-3.5 mt-4">
                          {ecoCart.map((item, idx) => (
                            <div key={item.id} className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-white/5 text-xs">
                              <div>
                                <span className="font-semibold block text-white font-sans">{item.name}</span>
                                <span className="text-[9px] text-[#00F5FF]/70 font-mono">${item.price} each</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => {
                                    const updated = [...ecoCart];
                                    updated[idx].qty = Math.max(0, updated[idx].qty - 1);
                                    setEcoCart(updated);
                                  }}
                                  className="w-5 h-5 bg-white/5 hover:bg-white/10 rounded font-bold font-mono inline-flex items-center justify-center cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="w-6 text-center font-mono font-bold text-white">{item.qty}</span>
                                <button 
                                  onClick={() => {
                                    const updated = [...ecoCart];
                                    updated[idx].qty++;
                                    setEcoCart(updated);
                                  }}
                                  className="w-5 h-5 bg-white/5 hover:bg-white/10 rounded font-bold font-mono inline-flex items-center justify-center cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Coupon codes logic */}
                        <div className="grid grid-cols-2 gap-2 mt-3.5">
                          <div>
                            <span className="text-[7.5px] text-white/40 font-mono block">COUPON DESCRIPTOR (try `CHANDRA_CGPA` or `PLASMID_AI`):</span>
                            <input 
                              type="text" 
                              value={ecoVoucher}
                              onChange={(e) => setEcoVoucher(e.target.value)}
                              placeholder="Voucher code"
                              className="w-full bg-slate-950 border border-white/10 rounded-lg p-1.5 text-[10.5px] font-mono outline-none text-[#00F5FF]"
                            />
                          </div>
                          <div className="flex items-end">
                            <button
                              onClick={calculateEcoInvoice}
                              className="w-full bg-[#00FF57] hover:bg-emerald-400 text-slate-950 font-bold text-[10.5px] py-1.5 px-3 rounded-lg font-mono tracking-wider transition-all cursor-pointer shadow shadow-[#00FF57]/20"
                            >
                              CALCULATE TRANSACTION
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Display calculations output */}
                      {ecoReceipt && (
                        <div className="bg-slate-950/80 p-4 rounded-xl border border-[#00FF57]/20 font-mono text-[9.5px] text-[#00FF9D] relative overflow-hidden space-y-1.5">
                          <div className="absolute top-0 right-0 p-2 text-white/10 text-[32px] select-none uppercase font-bold">INVOICE</div>
                          <p className="font-bold text-white text-[10.5px]">&gt; INCOMING TRANSACTION RECORD</p>
                          <p>Invoice Serial: {ecoReceipt.serial}</p>
                          <p>Timestamp: {ecoReceipt.timestamp}</p>
                          <p className="border-t border-white/5 pt-1">Purchased items lines:</p>
                          {ecoReceipt.cart.map((it: any) => (
                            <p key={it.id} className="text-white/70 pl-2">
                              • {it.name} (QTY: {it.qty}) &rarr; ${(it.price * it.qty).toFixed(2)}
                            </p>
                          ))}
                          <div className="border-t border-white/5 pt-1 mt-1 text-right space-y-0.5 font-bold text-white">
                            <p className="text-[#00F5FF]/80 text-[8.5px]">Subtotal: ${ecoReceipt.subtotal}</p>
                            {ecoDiscount > 0 && <p className="text-amber-400 text-[8.5px]">Dynamic Discount applied ({ecoDiscount}%): -${ecoReceipt.discount}</p>}
                            <p className="text-indigo-300 text-[8.5px]">Tax & VAT addition (18%): ${ecoReceipt.vat}</p>
                            <p className="text-emerald-400 text-xs text-[11px] pt-1">Total payload cost: ${ecoReceipt.totalPrice}</p>
                          </div>
                        </div>
                      )}

                    </motion.div>
                  )}

                  {/* AI CHATBOT REDIRECT SANDBOX */}
                  {selectedProjectSandbox === 'ai-chatbot' && (
                    <motion.div 
                      key="ai-chatbot-sandbox"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-6 space-y-4"
                    >
                      <Bot className="w-10 h-10 text-cyan-400 mx-auto animate-bounce" />
                      <div>
                        <h4 className="text-xs font-mono font-bold text-white uppercase">Direct assistant simulation integration</h4>
                        <p className="text-[11px] text-white/50 leading-relaxed max-w-sm mx-auto font-sans">
                          Click the interactive chat box located at the very top of page hero workspace to converse directly with our active neural assistant program, loaded with all project arrays!
                        </p>
                        <a 
                          href="#home" 
                          className="inline-flex items-center gap-1 bg-white/5 hover:bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20 text-[10px] uppercase font-mono py-1.5 px-3.5 rounded-xl transition-all mt-4"
                        >
                          LAUNCH CHANDRA_BOT IN HERO
                        </a>
                      </div>
                    </motion.div>
                  )}

                  {/* SCHOOL MANAGEMENT DBMS RETRO SIMULATOR */}
                  {selectedProjectSandbox === 'school-management' && (
                    <motion.div 
                      key="school-management-db-sandbox"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="bg-[#02040a]/40 p-4 rounded-xl border border-white/5">
                        <span className="text-[8px] bg-purple-500/10 text-purple-400 px-1.5 py-0.5 rounded font-mono font-semibold">DBMS_MySQL_SCHEMA</span>
                        <h4 className="text-xs font-bold text-white mt-1.5 font-display">School Management System</h4>
                        <p className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5">
                          Analyzes school records and runs select queries to return dataset structures. Choose query option:
                        </p>

                        <div className="flex flex-col sm:flex-row gap-2 mt-4">
                          <button
                            onClick={() => runPresetQuery('CGPA_HIGHLIGHTS')}
                            className="bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 text-white font-mono text-[9px] py-1.5 px-2 rounded-lg text-left transition-all cursor-pointer flex-1"
                          >
                            SELECT class TOKENS WHERE cgpa &gt; 9.0;
                          </button>
                          
                          <button
                            onClick={() => runPresetQuery('ENROLLED_COURSES')}
                            className="bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 text-white font-mono text-[9px] py-1.5 px-2 rounded-lg text-left transition-all cursor-pointer flex-1"
                          >
                            SELECT course NAMES JOIN dept ON ID;
                          </button>

                          <button
                            onClick={() => runPresetQuery('STATS_JOINS')}
                            className="bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 text-white font-mono text-[9px] py-1.5 px-2 rounded-lg text-left transition-all cursor-pointer flex-1"
                          >
                            SELECT department stats COUNT;
                          </button>
                        </div>
                      </div>

                      {/* Display SQL Query box inside beautiful retro terminal */}
                      {schoolDbQuery && (
                        <div className="bg-slate-950 p-4 rounded-xl border border-purple-500/20 font-mono text-[9.5px] text-purple-300 space-y-2">
                          <div className="flex justify-between text-[8px] text-white/30 border-b border-white/5 pb-1 select-none">
                            <span>SQL TERMINAL PROMPT</span>
                            <span>STATUS: COMPILE_OK</span>
                          </div>
                          <p className="text-[#00FF57]">&gt; EXECUTED QUERY: {schoolDbQuery}</p>
                          
                          {/* Render returned records table */}
                          {schoolDbResults && (
                            <div className="overflow-x-auto text-white/80 pt-1">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr className="border-b border-white/10 text-[8px] uppercase text-white/40">
                                    {Object.keys(schoolDbResults[0]).map((key) => (
                                      <th key={key} className="pb-1 pr-2">{key}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {schoolDbResults.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-white/5">
                                      {Object.values(row).map((val: any, cIdx) => (
                                        <td key={cIdx} className="py-1 pr-2 font-mono text-[9.5px]">{val}</td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      )}

                    </motion.div>
                  )}

                  {/* TAMBOLA BINGO GAME ENGINE SANDBOX */}
                  {selectedProjectSandbox === 'tambola-game' && (
                    <motion.div 
                      key="tambola-sandbox"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="bg-[#02040a]/40 p-4 rounded-xl border border-white/5 text-center sm:text-left">
                        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-mono font-semibold">LOGIC_RANDOM_GRID</span>
                        <h4 className="text-xs font-bold text-white mt-1.5 font-display">Combinatorial 18-Cell Bingo Ticket Builder</h4>
                        <p className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5">
                          Generates standard Indian Tambola matrix cards satisfying classic layout laws. Generate a card then draw game balls to highlight matching cells!
                        </p>

                        <div className="flex flex-wrap gap-2 justify-center sm:justify-start mt-3.5">
                          <button
                            onClick={generateTambolaGrid}
                            className="bg-cyan-500 text-slate-950 hover:bg-cyan-400 font-bold text-[10px] font-mono py-1.5 px-3 rounded-lg transition-all cursor-pointer font-sans"
                          >
                            CREATE_TAMBOLA_CARD
                          </button>
                          
                          {tambolaTicket && (
                            <button
                              onClick={drawTambolaBall}
                              className="bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold text-[10px] font-mono py-1.5 px-3 rounded-lg transition-all cursor-pointer font-sans"
                            >
                              DRAW lucky NUMBER BALL
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Display Ticket & Balls drawn */}
                      {tambolaTicket && (
                        <div className="space-y-3 mt-1.5">
                          
                          {/* Draw ball summary readout */}
                          <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-white/5 text-[10px] font-mono">
                            <span className="text-white/40">CALLED HISTORY ({drawnTambolaBalls.length} ball calls):</span>
                            {currentTambolaBall && (
                              <span className="text-[#00FF57] font-bold">LATEST BALL DRAWN: ## {currentTambolaBall} ##</span>
                            )}
                          </div>

                          {/* 9x3 grid UI */}
                          <div className="bg-slate-950 border border-white/10 rounded-xl p-3 max-w-sm mx-auto overflow-hidden">
                            <div className="grid grid-cols-9 gap-1 font-mono text-[10.5px]">
                              {tambolaTicket.map((rowArr, rId) => (
                                rowArr.map((num, cId) => {
                                  let isMatched = num > 0 && drawnTambolaBalls.includes(num);
                                  return (
                                    <div 
                                      key={`${rId}-${cId}`} 
                                      className={`h-9 border flex items-center justify-center rounded transition-all font-bold ${
                                        num === 0 
                                          ? 'bg-slate-900/40 border-white/5 text-transparent' 
                                          : isMatched 
                                            ? 'bg-emerald-500/20 border-emerald-400 text-[#00FF9D] glow-cyan font-extrabold'
                                            : 'bg-white/5 border-white/10 text-white'
                                      }`}
                                    >
                                      {num > 0 ? num : ''}
                                    </div>
                                  );
                                })
                              ))}
                            </div>
                          </div>

                          {/* Drawn balls slider list */}
                          <div className="flex flex-wrap gap-1 max-h-16 overflow-y-auto pr-1">
                            {drawnTambolaBalls.map((ballVal, i) => (
                              <span key={i} className="text-[8.5px] font-mono bg-white/5 px-2 py-0.5 rounded border border-white/5 text-cyan-400">
                                #{ballVal}
                              </span>
                            ))}
                          </div>

                        </div>
                      )}

                    </motion.div>
                  )}

                  {/* BOOK MANAGEMENT SYSTEM DIRECTORY SEARCH SANDBOX */}
                  {selectedProjectSandbox === 'contact-book' && (
                    <motion.div 
                      key="contact-book-sandbox"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="bg-[#02040a]/45 p-4 rounded-xl border border-white/5">
                        <span className="text-[8px] bg-[#00FF57]/10 text-[#00FF57] px-1.5 py-0.5 rounded font-mono font-semibold">BOOK_MANAGEMENT_DATA</span>
                        <h4 className="text-xs font-bold text-white mt-1.5 font-display">Book Management System Directory</h4>
                        <p className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5">
                          Allows instantaneous binary directory searches across her core connections indices. Try searching 'mits', 'email' or 'internship':
                        </p>

                        <div className="flex gap-2 mt-4">
                          <input 
                            type="text"
                            value={contactSearch}
                            onChange={(e) => setContactSearch(e.target.value)}
                            placeholder="Type index keyword... (mits, personal, helper)"
                            className="flex-1 bg-slate-950 border border-white/10 text-white rounded-lg p-2 text-xs font-mono outline-none focus:border-[#00F5FF]/40 text-[#00F5FF]"
                          />
                        </div>
                      </div>

                      {/* contacts display table list */}
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {filteredContacts.map((c, i) => (
                          <div key={i} className="bg-slate-950 p-2.5 rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center text-xs opacity-90 hover:opacity-100 transition-all">
                            <div className="space-y-0.5">
                              <span className="font-semibold block text-white font-sans">{c.name}</span>
                              <span className="text-[10px] text-cyan-400 font-mono tracking-wide">{c.email}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-2 sm:mt-0 justify-between">
                              <span className="text-[8px] bg-white/5 text-white/50 px-2 py-0.5 rounded border border-white/5 font-mono uppercase">{c.category}</span>
                              <span className="font-mono font-semibold text-white text-[10px]">{c.cell}</span>
                            </div>
                          </div>
                        ))}
                        {filteredContacts.length === 0 && (
                          <p className="text-[11px] text-white/30 italic text-center py-4">No connections found matching index criteria.</p>
                        )}
                      </div>

                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* Sidebar footer credentials details */}
              <div className="p-4 bg-slate-950/80 border-t border-white/5 flex flex-wrap justify-between items-center gap-3">
                <span className="text-[8.5px] font-mono text-white/30">UD. CHANDRAKALA // CSE_AI_COMPOSER</span>
                <span className="text-[8.5px] font-mono text-cyan-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  STANDALONE COMPILER EXECUTING
                </span>
              </div>

            </div>

          </div>
        </section>

        {/* ==================================== SECTION 7: CERTIFICATIONS WALL ==================================== */}
        <section id="certifications" className="space-y-6">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-mono font-bold uppercase tracking-wider text-white">06 // Certified credentials</h2>
          </div>

          {/* Cert cards layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CERTIFICATIONS_DATA.map((cert, id) => (
              <div 
                key={id} 
                className="bg-[#050816]/70 border border-white/10 rounded-2xl p-5 hover:border-[#00F5FF]/30 hover:scale-[1.01] transition-all duration-300 relative group overflow-hidden block"
              >
                {/* Visual hovering reflection gradients */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-all pointer-events-none duration-500" />
                
                <div className="flex justify-between items-start gap-2 mb-3.5">
                  <div className="p-2 rounded-xl bg-[#00F5FF]/5 text-[#00F5FF] border border-[#00F5FF]/10 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-[8px] bg-white/5 text-cyan-300 border border-white/5 px-2 py-0.5 rounded font-mono uppercase">Vouched</span>
                </div>

                <div className="space-y-1 select-text">
                  <h4 className="font-semibold text-white font-sans text-xs tracking-tight line-clamp-1">{cert.title}</h4>
                  <p className="text-white/50 text-[10.5px] font-mono">{cert.issuer}</p>
                </div>

                <p className="border-t border-white/5 pt-3 mt-4 text-[9px] font-mono text-cyan-400 tracking-wider">
                  &gt; CREDENTIAL // {cert.date}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================================== SECTION 8: ACHIEVEMENTS LEDGER & MILESTONES ==================================== */}
        <section id="achievements" className="bg-[#050816]/70 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-[110px] opacity-[0.03] select-none pointer-events-none font-sans">
            🏆
          </div>

          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-[#00FF57] animate-pulse" />
            <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-mono">Verified Milestones Register</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACHIEVEMENTS_DATA.map((ach, idx) => (
              <div 
                key={idx} 
                className="bg-slate-950 p-4 rounded-xl border border-white/5 space-y-1.5 text-xs opacity-90 hover:opacity-100 transition-all"
              >
                <div className="flex justify-between items-start gap-2">
                  <span className="font-semibold text-white font-sans text-[11.5px]">{ach.title}</span>
                  <span className="text-[8px] bg-[#00FF57]/10 text-[#00FF9D] border border-[#00FF57]/10 px-2 py-0.5 rounded font-mono uppercase shrink-0">
                    {ach.category}
                  </span>
                </div>
                <p className="text-[10px] text-purple-300 font-mono mt-0.5 leading-none">{ach.event}</p>
                <p className="text-white/60 text-[11px] leading-relaxed mt-1 font-sans pr-2">
                  {ach.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================================== SECTION 10: SECURE CONTACT ENVELOPE ==================================== */}
        <section id="contact" className="space-y-6">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-mono font-bold uppercase tracking-wider text-white">07 // Secure coordinate payload</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Action text items left side */}
            <div className="lg:col-span-5 bg-gradient-to-br from-indigo-950/10 to-slate-950/40 border border-white/10 rounded-3xl p-6 space-y-5">
              <span className="text-[9px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20 font-mono tracking-widest block uppercase font-bold w-fit">
                GPS COORDINATES: ANDHRA PRADESH, IN
              </span>
              
              <h3 className="text-base font-semibold text-white font-display">Let's Establish a Communication Grid Connection</h3>
              
              <p className="text-xs text-white/70 leading-relaxed font-sans">
                Recruiters, faculty sponsors, and peer developers can submit inquiries or opportunities 
                directly into my local offline portal or send coordinates directly to <b>ugranamchandrakala23@gmail.com</b>.
              </p>

              <div className="space-y-3 pt-2 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#00F5FF]" />
                  <span className="text-white/80">Punganur, Chittoor Dist, Andhra Pradesh, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#7B2FFF]" />
                  <span className="text-white/80 select-all">ugranamchandrakala23@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#00FF9D]" />
                  <span className="text-white/80">MITS Academic CSE (AI) Dept</span>
                </div>
              </div>
            </div>

            {/* Custom package contact form widget */}
            <div className="lg:col-span-7 bg-[#050816]/55 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
              <p className="text-[10px] text-[#00F5FF] font-mono tracking-wider uppercase mb-4">
                $ init transmission_socket_trigger --server_mits
              </p>
              <ContactSection />
            </div>
          </div>
        </section>

      </main>

      {/* ULTRA REGULATORY DIGITAL FOOTER */}
      <footer className="border-t border-white/5 bg-[#02040a] mt-12 py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          
          <div className="space-y-1">
            <span className="font-mono text-[10.5px] font-bold text-white tracking-widest block uppercase">UD. CHANDRAKALA</span>
            <span className="text-[9px] text-[#00FFF9]/80 font-mono block">MITS UNDERGRAD CSE AI 2023-2027</span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[9.5px]">
            <span className="text-white/40">HOSTED_NODE_SANDBOX: STABLE</span>
            <span className="flex items-center gap-1.5 text-[#00FF57]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF57] animate-ping" />
              PORT_3000_INGRESS_OK
            </span>
          </div>

        </div>
        <p className="text-[8.5px] font-mono text-white/20 text-center select-none max-w-2xl mx-auto mt-6 px-4">
          Regulatory Notice: Built as a fully responsive, state-of-the-art interactive portfolio representing her Python modeling feats, Plasmid training pipelines, NPTEL Silver credentials, and standard SQL ledger schemas. Operated strictly behind modern sandboxed viewport conditions. Powered by Google AI Studio.
        </p>
      </footer>

    </div>
  );
}
