import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useHeapAnimator } from '../../hooks/useHeapAnimator';
import { HeapCanvas } from '../../components/HeapCanvas';
import { ArrayVisualizer } from '../../components/ArrayVisualizer';
import { HeapControlPanel } from '../../components/HeapControlPanel';
import { HeapStatsPanel } from '../../components/HeapStatsPanel';

export const HeapVisualizer = () => {
  const { type = 'min' } = useParams();
  const {
    heapArray,
    currentStep,
    isPlaying,
    setIsPlaying,
    speedMs,
    setSpeedMs,
    stats,
    executeOperation,
    reset
  } = useHeapAnimator(type);

  // Auto-build heap on mount for demonstration
  useEffect(() => {
    executeOperation('build');
  }, [type, executeOperation]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col xl:flex-row w-full h-full gap-6 p-1 overflow-hidden"
    >
      {/* Left Panel: Controls */}
      <div className="flex flex-col w-full xl:w-80 shrink-0 h-full overflow-y-auto scrollbar-gutter-stable">
        <HeapControlPanel
          type={type}
          onInsert={(val) => executeOperation('insert', val)}
          onExtract={() => executeOperation('extract')}
          onSearch={(val) => executeOperation('search', val)}
          onBuild={() => executeOperation('build')}
          onReset={reset}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          speedMs={speedMs}
          onSpeedChange={setSpeedMs}
        />
      </div>

      {/* Center Panel: Visualizer */}
      <div className="flex-1 flex flex-col min-w-0 h-full gap-6">
        {/* Tree Canvas */}
        <div className="flex-1 relative glass-panel overflow-hidden shadow-2xl">
          <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
             <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border ${type === 'min' ? 'bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan' : 'bg-brand-purple/10 border-brand-purple/30 text-brand-purple'}`}>
                {type} Heap Mode
             </div>
          </div>
          <HeapCanvas heapArray={heapArray} currentStep={currentStep} />
        </div>

        {/* Array Representation */}
        <ArrayVisualizer heapArray={heapArray} currentStep={currentStep} />
      </div>

      {/* Right Panel: Stats */}
      <div className="flex flex-col w-full xl:w-80 shrink-0 h-full overflow-y-auto scrollbar-gutter-stable">
        <HeapStatsPanel stats={stats} currentStep={currentStep} type={type} />
      </div>
    </motion.div>
  );
};
