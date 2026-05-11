import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ArrayVisualizer = ({ heapArray, currentStep }) => {
  const getElementState = (index) => {
    if (!currentStep) return 'default';
    if (currentStep.index === index || currentStep.parentIndex === index || currentStep.childIndex === index || currentStep.targetIndex === index) {
      switch (currentStep.action) {
        case 'COMPARE': return 'comparing';
        case 'SWAP': return 'swapping';
        case 'INSERT_NODE': return 'inserted';
        case 'FOUND': return 'found';
        case 'REMOVE_ROOT': return 'error';
        case 'REPOSITION': return 'inserted';
        default: return 'default';
      }
    }
    return 'default';
  };

  const getColors = (state) => {
    switch (state) {
      case 'comparing': return 'bg-amber-500/80 border-amber-400 shadow-amber-500/30';
      case 'swapping': return 'bg-purple-600/80 border-purple-400 shadow-purple-500/30';
      case 'inserted': return 'bg-blue-600/80 border-blue-400 shadow-blue-500/30';
      case 'found': return 'bg-emerald-600/80 border-emerald-400 shadow-emerald-500/30';
      case 'error': return 'bg-rose-600/80 border-rose-400 shadow-rose-500/30';
      default: return 'bg-slate-800/40 border-slate-700/50 shadow-transparent';
    }
  };

  return (
    <div className="w-full bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/5 p-6 mt-6 overflow-x-auto custom-scrollbar">
      <div className="flex flex-col gap-4 min-w-max">
        <div className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-2">
          Array Representation (Level-Order)
        </div>
        
        <div className="flex items-end gap-2 h-20">
          <AnimatePresence mode="popLayout">
            {heapArray.map((node, i) => {
              const state = getElementState(i);
              return (
                <motion.div
                  key={node.id}
                  layout
                  initial={{ scale: 0, y: 20, opacity: 0 }}
                  animate={{ 
                    scale: state !== 'default' ? 1.05 : 1, 
                    y: 0, 
                    opacity: 1,
                  }}
                  exit={{ scale: 0, y: 20, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="text-[10px] font-mono text-slate-500 font-bold">
                    {i}
                  </div>
                  <div className={`
                    w-14 h-14 rounded-xl border-2 flex items-center justify-center text-white font-bold text-lg
                    backdrop-blur-xl transition-all duration-300 shadow-lg
                    ${getColors(state)}
                  `}>
                    {node.value}
                  </div>
                </motion.div>
              );
            })}
            
            {heapArray.length === 0 && (
              <div className="h-14 flex items-center text-slate-500 font-medium italic text-sm">
                Heap is empty...
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
