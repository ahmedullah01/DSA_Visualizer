import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const HashFunctionPanel = ({ currentStep, size }) => {
  const showCalc = currentStep && currentStep.activeValue !== undefined && currentStep.activeBucket !== undefined;

  return (
    <div className="glass-panel p-4 flex flex-col items-center justify-center w-full shadow-2xl relative overflow-hidden h-[7rem] bg-slate-900/40 border-slate-700/50 backdrop-blur-xl shrink-0">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-cyan/10 via-transparent to-brand-purple/10 blur-2xl pointer-events-none"></div>
      
      <h3 className="text-[9px] uppercase font-bold text-slate-500 tracking-[0.2em] absolute top-3 left-0 right-0 text-center">
        Active Hash Calculation
      </h3>

      <div className="flex items-center gap-4 text-2xl font-mono relative z-10 mt-4">
        <span className="text-slate-400 font-bold">hash(</span>
        <div className="w-16 h-14 bg-slate-950/60 border border-slate-700/50 rounded-xl flex items-center justify-center text-white font-bold relative shadow-inner">
          <AnimatePresence mode="popLayout">
            {showCalc ? (
              <motion.span
                key={currentStep.activeValue}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="text-brand-cyan drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]"
              >
                {currentStep.activeValue}
              </motion.span>
            ) : (
              <span className="text-slate-700">x</span>
            )}
          </AnimatePresence>
        </div>
        <span className="text-slate-400 font-bold">) = </span>
        <div className="w-36 h-14 bg-slate-950/60 border border-slate-700/50 rounded-xl flex items-center justify-center text-white font-bold px-4 shadow-inner">
          <AnimatePresence mode="popLayout">
            {showCalc ? (
              <motion.span
                key={`calc-${currentStep.activeValue}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-slate-200"
              >
                {currentStep.activeValue} <span className="text-brand-purple mx-1 font-black">%</span> {size}
              </motion.span>
            ) : (
              <span className="text-slate-700">-</span>
            )}
          </AnimatePresence>
        </div>
        <span className="text-slate-400 font-bold"> = </span>
        <div className="w-16 h-14 bg-slate-950/60 border border-brand-cyan/40 rounded-xl flex items-center justify-center text-white font-bold shadow-[0_0_20px_rgba(34,211,238,0.15)] relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-cyan/5 animate-pulse" />
          <AnimatePresence mode="popLayout">
            {showCalc ? (
              <motion.span
                key={`res-${currentStep.activeBucket}`}
                initial={{ opacity: 0, scale: 2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-brand-cyan text-3xl drop-shadow-[0_0_12px_rgba(34,211,238,0.8)] relative z-10"
              >
                {currentStep.activeBucket}
              </motion.span>
            ) : (
              <span className="text-slate-700 relative z-10">-</span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

