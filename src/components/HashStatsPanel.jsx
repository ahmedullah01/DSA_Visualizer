import React, { useEffect, useRef } from 'react';
import { Activity, Database, AlertCircle, Hash, History } from 'lucide-react';
import { motion } from 'framer-motion';

export const HashStatsPanel = ({ stats, currentStep, steps = [], currentStepIdx = 0 }) => {
  const feedRef = useRef(null);
  const activeStepRef = useRef(null);

  // Auto-scroll to current step in feed
  useEffect(() => {
    if (activeStepRef.current && feedRef.current) {
      activeStepRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, [currentStepIdx]);

  return (
    <div className="glass-panel p-6 flex flex-col gap-6 w-full shadow-2xl relative overflow-hidden group bg-slate-900/40 border-slate-700/50 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-brand-purple/20 text-brand-purple shadow-[0_0_15px_rgba(168,85,247,0.2)]">
          <Activity size={20} />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">Analytics</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Database, label: 'Table Size', val: stats.tableSize, color: 'text-brand-cyan', bg: 'bg-brand-cyan/5' },
          { icon: Hash, label: 'Load Factor', val: stats.loadFactor, color: 'text-brand-purple', bg: 'bg-brand-purple/5' },
          { icon: Activity, label: 'Elements', val: stats.totalElements, color: 'text-emerald-400', bg: 'bg-emerald-400/5' },
          { icon: AlertCircle, label: 'Collisions', val: stats.totalCollisions, color: 'text-rose-400', bg: 'bg-rose-400/5' }
        ].map((stat, i) => (
          <div key={i} className="bg-slate-950/40 border border-slate-700/30 rounded-2xl p-4 flex flex-col hover:bg-slate-800/40 transition-all duration-300 group/stat relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-16 h-16 ${stat.bg} blur-2xl rounded-full -mr-8 -mt-8 opacity-50 group-hover/stat:opacity-100 transition-opacity`} />
            <div className="flex items-center gap-2 text-slate-400 mb-2 relative z-10">
              <stat.icon size={14} />
              <span className="text-[10px] uppercase font-bold tracking-[0.2em]">{stat.label}</span>
            </div>
            <span className={`text-2xl font-black font-mono text-white relative z-10`}>
              {stat.val}
            </span>
          </div>
        ))}
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent w-full" />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] uppercase font-bold text-slate-300 tracking-[0.2em]">Operation Feed</h3>
          <History size={14} className="text-slate-500" />
        </div>

        {/* Fixed-height scrollable feed — works in both fixed and scrollable parent containers */}
        <div className="bg-slate-950/40 border border-slate-700/50 rounded-2xl relative shadow-inner overflow-hidden">
          <div
            ref={feedRef}
            className="overflow-y-auto custom-scrollbar p-4 space-y-2 scroll-smooth"
            style={{ maxHeight: '320px', minHeight: '160px' }}
          >
            {steps.length > 0 ? (
              steps.map((step, idx) => {
                const isActive = currentStepIdx - 1 === idx;
                const isPast = idx < currentStepIdx - 1;

                return (
                  <motion.div
                    key={idx}
                    ref={isActive ? activeStepRef : null}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{
                      opacity: isActive ? 1 : isPast ? 0.55 : 0.25,
                      x: 0,
                      scale: isActive ? 1.01 : 1
                    }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-3 px-3 py-2.5 rounded-xl ${isActive ? 'bg-brand-cyan/10 border border-brand-cyan/20' : ''}`}
                  >
                    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      isActive
                        ? 'bg-brand-cyan shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse'
                        : isPast ? 'bg-slate-600' : 'bg-slate-800'
                    }`} />
                    <p className={`text-xs leading-relaxed font-medium ${isActive ? 'text-white' : 'text-slate-400'}`}>
                      {step.message}
                    </p>
                  </motion.div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-500 text-xs italic gap-3 py-10">
                <div className="w-10 h-1 bg-slate-800 rounded-full animate-pulse" />
                Awaiting operation...
              </div>
            )}
          </div>
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-slate-950/70 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}


