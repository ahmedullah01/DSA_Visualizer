import React from 'react';
import { useCLLAnimator } from '../../hooks/useCLLAnimator';
import { SLLControlPanel } from '../../components/SLLControlPanel';
import { InfoPanel } from '../../components/InfoPanel';
import { CLLCanvas } from '../../components/CLLCanvas';
import { motion } from 'framer-motion';

export const CircularLinkedListVisualizer = () => {
  const {
    head,
    currentStep,
    isPlaying,
    setIsPlaying,
    speedMs,
    setSpeedMs,
    stats,
    executeOperation,
    reset
  } = useCLLAnimator();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col xl:flex-row w-full h-full gap-6 overflow-y-auto xl:overflow-hidden p-1"
    >
      <div className="flex flex-col w-full xl:w-80 shrink-0 xl:h-full justify-center order-2 xl:order-1 xl:overflow-y-auto scrollbar-gutter-stable pr-1">
         <SLLControlPanel 
            onInsertHead={(val) => executeOperation('insertHead', val)}
            onInsertTail={(val) => executeOperation('insertTail', val)}
            onInsertAt={(val, idx) => executeOperation('insertAt', val, idx)}
            onDelete={(val) => executeOperation('delete', val)}
            onSearch={(val) => executeOperation('search', val)}
            onReset={reset}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            speedMs={speedMs}
            onSpeedChange={setSpeedMs}
         />
      </div>

      <div className="flex-1 min-h-[500px] xl:h-full relative glass-panel overflow-hidden shadow-2xl order-1 xl:order-2">
        <CLLCanvas head={head} currentStep={currentStep} />
      </div>

      <div className="flex flex-col w-full xl:w-80 shrink-0 xl:h-full justify-center order-3 xl:order-3 xl:overflow-y-auto scrollbar-gutter-stable pr-1">
        <InfoPanel stats={stats} currentStep={currentStep} type="list" />
      </div>
    </motion.div>
  );
};
