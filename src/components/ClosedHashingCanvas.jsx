import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, AlertTriangle, CheckCircle2, Search, Trash2 } from 'lucide-react';

export const ClosedHashingCanvas = ({ table, currentStep, size }) => {
  const containerRef = useRef(null);
  const activeSlotRef = useRef(null);

  // Auto-scroll to active slot
  useEffect(() => {
    if (activeSlotRef.current && containerRef.current) {
      activeSlotRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest'
      });
    }
  }, [currentStep?.activeSlot]);

  return (
    <div ref={containerRef} className="w-full h-full p-8 flex flex-col items-center justify-center overflow-auto relative bg-slate-950/20 custom-scrollbar scroll-smooth">
      
      {/* Probe Jump Visualization Arc Canvas (Conceptual) */}
      <div className="absolute inset-0 pointer-events-none flex justify-center items-center opacity-40">
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-purple/10 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center gap-6 max-w-6xl mx-auto py-12">
        {table.map((val, index) => {
          const isActiveSlot = currentStep && currentStep.activeSlot === index;
          const isCollision = isActiveSlot && currentStep.collision;
          const isFound = isActiveSlot && currentStep.found;
          const isDeleted = val === 'DELETED';
          const isEmpty = val === null;

          return (
            <div 
              key={`slot-${index}`} 
              ref={isActiveSlot ? activeSlotRef : null}
              className="flex flex-col items-center gap-4 relative"
            >
              
              {/* Probe Pointer */}
              <div className="h-10 flex items-end justify-center w-full relative">
                <AnimatePresence>
                  {isActiveSlot && (
                    <motion.div
                      initial={{ opacity: 0, y: -30, scale: 0.5 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -15, scale: 0.5 }}
                      className="flex flex-col items-center absolute bottom-0"
                    >
                      <motion.div 
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="flex flex-col items-center"
                      >
                        <span className={`text-[9px] font-black uppercase tracking-widest mb-1.5 px-2 py-0.5 rounded-full border ${
                          isCollision ? 'text-rose-400 bg-rose-400/10 border-rose-400/30' : 
                          isFound ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30' : 
                          'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/30'
                        }`}>
                          {currentStep.probeStep !== undefined ? `Probe ${currentStep.probeStep}` : 'Target'}
                        </span>
                        <ArrowDown size={22} strokeWidth={3} className={isCollision ? 'text-rose-400' : isFound ? 'text-emerald-400' : 'text-brand-cyan'} />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Slot Box */}
              <motion.div
                animate={{
                  borderColor: isCollision ? 'rgba(244, 63, 94, 0.8)' : isFound ? 'rgba(52, 211, 153, 0.8)' : isActiveSlot ? 'rgba(34, 211, 238, 0.8)' : 'rgba(255, 255, 255, 0.15)',
                  backgroundColor: isCollision ? 'rgba(244, 63, 94, 0.15)' : isFound ? 'rgba(52, 211, 153, 0.15)' : isActiveSlot ? 'rgba(34, 211, 238, 0.15)' : 'rgba(15, 23, 42, 0.6)',
                  scale: isActiveSlot ? 1.15 : 1,
                  y: isActiveSlot ? -8 : 0,
                  boxShadow: isActiveSlot ? (isCollision ? '0 0 25px rgba(244, 63, 94, 0.3)' : '0 0 25px rgba(34, 211, 238, 0.25)') : '0 4px 6px -1px rgba(0,0,0,0.2)'
                }}
                className={`w-20 h-20 border-2 rounded-2xl flex items-center justify-center relative shadow-2xl backdrop-blur-md transition-colors duration-300 ${isDeleted ? 'border-dashed border-slate-700 bg-slate-950/40' : ''}`}
              >
                <AnimatePresence mode="popLayout">
                  {isEmpty && (
                    <motion.span 
                      key="empty"
                      initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} exit={{ opacity: 0 }}
                      className="text-slate-600 font-mono text-[10px] font-bold tracking-widest"
                    >
                      NULL
                    </motion.span>
                  )}
                  {isDeleted && (
                    <motion.div 
                      key="deleted"
                      initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0 }}
                      className="text-slate-500 font-mono text-[10px] font-black uppercase flex flex-col items-center"
                    >
                      <Trash2 size={16} className="mb-1 opacity-50" />
                      <span>Deleted</span>
                    </motion.div>
                  )}
                  {!isEmpty && !isDeleted && (
                    <motion.div 
                      key={`val-${val}`}
                      initial={{ opacity: 0, scale: 0.5, rotate: -15 }} 
                      animate={{ opacity: 1, scale: 1, rotate: 0 }} 
                      exit={{ opacity: 0, scale: 0 }}
                      className="flex flex-col items-center"
                    >
                      <span className="text-2xl font-bold text-white drop-shadow-lg font-mono">
                        {val}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {isActiveSlot && (
                  <motion.div 
                    layoutId="slot-highlight"
                    className={`absolute -inset-2.5 border-2 border-dashed rounded-[1.5rem] ${isCollision ? 'border-rose-400/40' : isFound ? 'border-emerald-400/40' : 'border-brand-cyan/40'}`}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  />
                )}
                
                <AnimatePresence>
                  {isCollision && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-3 -right-3 bg-rose-500 rounded-full p-1.5 shadow-lg shadow-rose-500/20 z-20 text-white"
                    >
                      <AlertTriangle size={14} />
                    </motion.div>
                  )}
                  {isFound && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-3 -right-3 bg-emerald-500 rounded-full p-1.5 shadow-lg shadow-emerald-500/20 z-20 text-white"
                    >
                      <CheckCircle2 size={14} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Index Label */}
              <div className="text-slate-400 font-mono font-black text-[10px] mt-1 bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-700/50 shadow-inner group-hover:text-white transition-colors">
                IDX <span className="text-brand-cyan ml-1">{index}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


