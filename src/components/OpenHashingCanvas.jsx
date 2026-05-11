import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, AlertTriangle, CheckCircle2, Search, Trash2 } from 'lucide-react';

export const OpenHashingCanvas = ({ table, currentStep, size }) => {
  const containerRef = useRef(null);
  const activeBucketRef = useRef(null);
  const activeNodeRef = useRef(null);

  // Auto-scroll to active bucket (Vertical)
  useEffect(() => {
    if (activeBucketRef.current && containerRef.current) {
      activeBucketRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest'
      });
    }
  }, [currentStep?.activeBucket]);

  // Auto-scroll to active node (Horizontal)
  useEffect(() => {
    if (activeNodeRef.current) {
      activeNodeRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [currentStep?.activeChainIndex]);

  return (
    <div ref={containerRef} className="w-full h-full p-8 flex flex-col overflow-y-auto custom-scrollbar bg-slate-950/20 scroll-smooth">
      <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full min-h-full justify-center py-10">
        {table.map((chain, bucketIndex) => {
          const isActiveBucket = currentStep && currentStep.activeBucket === bucketIndex;
          const isCollision = isActiveBucket && currentStep.collision;
          const isInserting = isActiveBucket && currentStep.inserting;
          const isSuccess = isActiveBucket && currentStep.success;
          
          return (
            <div 
              key={`bucket-${bucketIndex}`} 
              ref={isActiveBucket ? activeBucketRef : null}
              className="flex items-center gap-6 relative"
            >
              {/* Bucket Index Indicator */}
              <div className="w-12 text-right font-mono text-slate-500 font-bold text-sm shrink-0">
                [{bucketIndex}]
              </div>

              {/* Bucket Header / Base Slot */}
              <div className="relative shrink-0">
                <motion.div
                  animate={{
                    borderColor: isActiveBucket 
                      ? (isCollision ? 'rgba(244, 63, 94, 0.8)' : isSuccess ? 'rgba(52, 211, 153, 0.8)' : 'rgba(34, 211, 238, 0.8)') 
                      : 'rgba(255, 255, 255, 0.1)',
                    backgroundColor: isActiveBucket 
                      ? (isCollision ? 'rgba(244, 63, 94, 0.15)' : 'rgba(34, 211, 238, 0.1)') 
                      : 'rgba(15, 23, 42, 0.6)',
                    scale: isActiveBucket ? 1.05 : 1,
                    boxShadow: isActiveBucket 
                      ? (isCollision ? '0 0 25px rgba(244, 63, 94, 0.3)' : '0 0 25px rgba(34, 211, 238, 0.25)') 
                      : 'none'
                  }}
                  className="w-16 h-16 border-2 rounded-2xl flex items-center justify-center relative z-10 shadow-xl backdrop-blur-sm transition-colors duration-300"
                >
                  {chain.length === 0 ? (
                    <span className="text-slate-600 font-mono text-xs font-bold tracking-widest opacity-40">NULL</span>
                  ) : (
                    <motion.div 
                      animate={{ 
                        scale: [1, 1.2, 1],
                        backgroundColor: isActiveBucket ? '#22d3ee' : '#334155'
                      }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-3 h-3 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                    />
                  )}
                  
                  <AnimatePresence>
                    {isCollision && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.5 }}
                        animate={{ opacity: 1, y: -45, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="absolute whitespace-nowrap flex items-center gap-1.5 px-3 py-1 bg-rose-500 text-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg z-20"
                      >
                        <AlertTriangle size={12} />
                        Collision
                      </motion.div>
                    )}
                    {isSuccess && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute -top-2 -right-2 bg-emerald-500 rounded-full p-1 shadow-lg z-20 text-white"
                      >
                        <CheckCircle2 size={16} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Chain Nodes */}
              <div className="flex items-center gap-0 flex-1 py-2 overflow-x-auto custom-scrollbar no-scrollbar min-h-[80px]">
                <AnimatePresence mode="popLayout">
                  {chain.map((val, chainIndex) => {
                    const isActiveNode = isActiveBucket && currentStep.activeChainIndex === chainIndex;
                    const isTraversing = isActiveNode && currentStep.traversing;
                    const isFound = isActiveNode && currentStep.found;
                    const isDeleting = isActiveNode && currentStep.deleting;

                    return (
                      <motion.div
                        key={`node-${bucketIndex}-${chainIndex}-${val}`}
                        ref={isActiveNode ? activeNodeRef : null}
                        layout
                        initial={{ opacity: 0, x: -50, scale: 0.5 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.2, x: 20 }}
                        transition={{ 
                          type: 'spring', 
                          stiffness: 350, 
                          damping: 25,
                          layout: { duration: 0.4 }
                        }}
                        className="flex items-center shrink-0"
                      >
                        {/* Connector Arrow */}
                        <motion.div
                          animate={{
                            color: isActiveBucket && (currentStep.activeChainIndex >= chainIndex || currentStep.activeChainIndex === undefined) 
                              ? '#22d3ee' 
                              : '#334155',
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{ repeat: Infinity, duration: 2, delay: chainIndex * 0.2 }}
                          className="px-2"
                        >
                          <ArrowRight size={20} strokeWidth={3} />
                        </motion.div>
                        
                        {/* The Node */}
                        <div className="relative group">
                          <motion.div
                            animate={{
                              borderColor: isFound ? 'rgba(52, 211, 153, 0.8)' : isDeleting ? 'rgba(244, 63, 94, 0.8)' : isTraversing ? 'rgba(34, 211, 238, 0.8)' : 'rgba(255, 255, 255, 0.15)',
                              backgroundColor: isFound ? 'rgba(52, 211, 153, 0.15)' : isTraversing ? 'rgba(34, 211, 238, 0.15)' : 'rgba(15, 23, 42, 0.8)',
                              scale: isActiveNode ? 1.15 : 1,
                              y: isTraversing ? -8 : 0,
                              boxShadow: isActiveNode ? '0 10px 25px -5px rgba(0,0,0,0.4)' : '0 4px 6px -1px rgba(0,0,0,0.1)'
                            }}
                            className="w-16 h-16 border-2 rounded-2xl flex items-center justify-center font-mono font-bold text-white text-xl relative shadow-2xl backdrop-blur-md"
                          >
                            {val}
                            
                            {/* Inner Glow */}
                            <div className={`absolute inset-0 rounded-2xl opacity-20 transition-colors duration-500 ${isFound ? 'bg-emerald-400' : isTraversing ? 'bg-brand-cyan' : 'bg-transparent'}`} />

                            <AnimatePresence>
                              {isTraversing && (
                                <motion.div 
                                  layoutId={`node-ping-${bucketIndex}`}
                                  className="absolute -inset-2 border-2 border-brand-cyan/40 rounded-[1.25rem]"
                                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                                  transition={{ duration: 1.5, repeat: Infinity }}
                                />
                              )}
                              {isFound && (
                                <motion.div
                                  initial={{ scale: 0.8, opacity: 0 }}
                                  animate={{ scale: 1.2, opacity: 1 }}
                                  className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
                                >
                                  <Search className="text-emerald-400 mb-1" size={14} />
                                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-tighter bg-slate-900/80 px-2 py-0.5 rounded-full border border-emerald-500/30">Found</span>
                                </motion.div>
                              )}
                              {isDeleting && (
                                <motion.div
                                  initial={{ scale: 0.8, opacity: 0 }}
                                  animate={{ scale: 1.2, opacity: 1 }}
                                  className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
                                >
                                  <Trash2 className="text-rose-400 mb-1" size={14} />
                                  <span className="text-[10px] text-rose-400 font-bold uppercase tracking-tighter bg-slate-900/80 px-2 py-0.5 rounded-full border border-rose-500/30">Removing</span>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
                
                <AnimatePresence>
                  {isInserting && (
                    <motion.div
                      initial={{ opacity: 0, x: -30, scale: 0.5 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="flex items-center shrink-0 ml-2"
                    >
                      <ArrowRight size={20} className="text-brand-cyan animate-pulse" />
                      <div className="w-16 h-16 border-2 border-dashed border-brand-cyan/40 rounded-2xl flex items-center justify-center bg-brand-cyan/5">
                        <motion.div 
                          animate={{ opacity: [0.3, 0.7, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="w-2 h-2 bg-brand-cyan rounded-full"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {chain.length > 0 && !isInserting && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center shrink-0"
                  >
                    <ArrowRight size={20} className="text-slate-800 mx-2" />
                    <span className="text-slate-700 font-mono text-[10px] font-bold tracking-[0.2em] uppercase opacity-60">NULL</span>
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};



