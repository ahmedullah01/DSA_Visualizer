import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Network, GitFork, Database, List, Sparkles, ChevronDown, Github, Linkedin, Hash } from 'lucide-react';
import { motion } from 'framer-motion';
import { Background } from '../components/shared/Background';

const modules = [
  {
    id: 'bst',
    title: 'Binary Search Tree',
    description: 'Visualize insertions, deletions, and traversals in O(log n) time.',
    icon: <Network size={32} />,
    color: 'from-brand-cyan to-brand-blue',
    shadow: 'shadow-brand-cyan/20',
    ready: true
  },
  {
    id: 'avl',
    title: 'AVL Tree',
    description: 'Self-balancing binary search tree with auto-rotations.',
    icon: <GitFork size={32} />,
    color: 'from-emerald-400 to-teal-500',
    shadow: 'shadow-emerald-500/20',
    ready: true
  },
  {
    id: 'heap',
    title: 'Min / Max Heap',
    description: 'Priority queue implementation using array-based binary trees.',
    icon: <Database size={32} />,
    color: 'from-amber-400 to-orange-500',
    shadow: 'shadow-orange-500/20',
    ready: true
  },
  {
    id: 'linkedlist',
    title: 'Linked List',
    description: 'Singly, doubly, and circular node-based linear structures.',
    icon: <List size={32} />,
    color: 'from-purple-500 to-fuchsia-600',
    shadow: 'shadow-fuchsia-500/20',
    ready: true
  },
  {
    id: 'hashing',
    title: 'Hash Tables',
    description: 'Explore Open & Closed hashing, chaining, and probing collision techniques.',
    icon: <Hash size={32} />,
    color: 'from-pink-500 to-rose-600',
    shadow: 'shadow-pink-500/20',
    ready: true
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export const LandingPage = () => {
  const navigate = useNavigate();

  const handleScroll = () => {
    const aboutSection = document.getElementById('about-section');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="h-screen w-full bg-[#060816] text-slate-100 overflow-y-auto overflow-x-hidden relative scroll-smooth selection:bg-brand-cyan/30">
      <Background />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-6 z-10 pt-16 pb-24">
        {/* Hero Content */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="mb-8 p-1 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/10 shadow-2xl backdrop-blur-xl"
          >
            <div className="bg-[#060816]/80 rounded-[22px] p-5">
              <Network className="text-brand-cyan animate-pulse" size={56} />
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]"
          >
            <span className="bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
              ALGORITHM<br/>
            </span>
            <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple bg-clip-text text-transparent">
              VISUALIZER
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 font-medium max-w-xl leading-relaxed opacity-80"
          >
            A high-fidelity interactive platform for mastering complex data structures through cinematic visual simulations.
          </motion.p>
        </div>

        {/* Modules Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl mb-12"
        >
          {modules.map((mod) => (
            <motion.div
              key={mod.id}
              variants={itemVariants}
              whileHover={mod.ready ? { y: -12, scale: 1.02 } : {}}
              whileTap={mod.ready ? { scale: 0.98 } : {}}
              onClick={() => mod.ready && navigate(`/visualizer/${mod.id}`)}
              className={`
                relative overflow-hidden rounded-[2rem] border transition-all duration-500 group
                ${mod.ready 
                  ? 'bg-white/[0.03] border-white/10 hover:border-brand-cyan/40 cursor-pointer shadow-2xl' 
                  : 'bg-white/[0.01] border-white/5 opacity-50 cursor-not-allowed'}
              `}
            >
              {/* Internal Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${mod.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="p-8 h-full flex flex-col relative z-10">
                <div className={`
                  w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500
                  ${mod.ready 
                    ? 'bg-white/5 border border-white/10 text-brand-cyan group-hover:scale-110 group-hover:bg-brand-cyan group-hover:text-black shadow-lg shadow-brand-cyan/0 group-hover:shadow-brand-cyan/20' 
                    : 'bg-white/5 text-slate-600'}
                `}>
                  {mod.icon}
                </div>

                <h3 className={`text-2xl font-bold mb-3 tracking-tight ${mod.ready ? 'text-white' : 'text-slate-600'}`}>
                  {mod.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
                  {mod.description}
                </p>

                <div className="mt-auto">
                  {mod.ready ? (
                    <div className="flex items-center gap-2 text-brand-cyan text-xs font-black uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                      Launch Environment 
                      <span>→</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-slate-600 text-[10px] font-black uppercase tracking-widest border border-white/5">
                      <Sparkles size={10} /> Researching
                    </div>
                  )}
                </div>
              </div>

              {/* Hover Glow Border */}
              <div className={`
                absolute inset-0 border-2 border-brand-cyan/0 rounded-[2rem] transition-all duration-500 pointer-events-none
                ${mod.ready ? 'group-hover:border-brand-cyan/40 group-hover:shadow-[inset_0_0_20px_rgba(34,211,238,0.1)]' : ''}
              `}></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 flex flex-col items-center gap-2 text-slate-500 cursor-pointer hover:text-white transition-colors group"
          onClick={handleScroll}
        >
          <span className="text-xs font-medium tracking-widest uppercase opacity-70 group-hover:opacity-100 transition-opacity">About Developer</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={20} className="group-hover:text-brand-cyan transition-colors" />
          </motion.div>
        </motion.div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section 
        id="about-section" 
        className="relative min-h-[70vh] flex items-center justify-center p-6 z-10 border-t border-white/5 bg-brand-bg/80 backdrop-blur-sm"
      >
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
          className="max-w-4xl w-full flex flex-col items-center text-center relative glass-panel p-12"
        >
          {/* Subtle glow behind the about card */}
          <div className="absolute inset-0 bg-brand-purple/5 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="w-20 h-20 rounded-full bg-brand-surface border border-brand-cyan/20 mb-6 flex items-center justify-center shadow-lg shadow-brand-cyan/10">
            <span className="text-3xl font-bold text-white tracking-widest">AU</span>
          </div>

          <h2 className="text-sm font-bold text-slate-500 tracking-widest uppercase mb-2">About Me</h2>
          
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ahmed Ullah
          </h3>
          
          <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl mb-12">
            Passionate Computer Science student focused on Data Structures, Algorithms, and modern web-based visualizations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a 
              href="https://github.com/ahmedullah01" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-button flex items-center gap-3 px-6 py-3 group"
            >
              <Github size={20} className="group-hover:text-brand-cyan transition-colors" />
              GitHub Profile
            </a>
            <a 
              href="https://www.linkedin.com/in/ahmedullah-705854358/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-button flex items-center gap-3 px-6 py-3 group"
            >
              <Linkedin size={20} className="group-hover:text-brand-blue transition-colors" />
              LinkedIn Network
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer / Version overlay */}
      <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1 }}
         className="fixed bottom-6 left-6 text-slate-600 text-xs font-mono z-10 pointer-events-none hidden md:block"
      >
        v2.0.0 Architecture • Modular Ready
      </motion.div>
    </div>
  );
};
