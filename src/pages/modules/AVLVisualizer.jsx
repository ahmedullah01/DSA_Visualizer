import React from 'react';
import { AVLCanvas } from '../../components/AVLCanvas';
import { AVLControlPanel } from '../../components/AVLControlPanel';
import { InfoPanel } from '../../components/InfoPanel';
import { useAVLAnimator } from '../../hooks/useAVLAnimator';
import { motion } from 'framer-motion';

export const AVLVisualizer = () => {
  const {
    root,
    currentStep,
    isPlaying,
    setIsPlaying,
    speedMs,
    setSpeedMs,
    stats,
    executeOperation,
    reset,
    steps,
    currentStepIdx
  } = useAVLAnimator();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col xl:flex-row w-full h-full gap-6 overflow-y-auto xl:overflow-hidden p-1"
    >
      {/* Left Sidebar - Controls */}
      <div className="flex flex-col w-full xl:w-80 shrink-0 xl:h-full gap-6 order-2 xl:order-1 xl:overflow-y-auto scrollbar-gutter-stable pr-1">
        <AVLControlPanel
          onInsert={(val) => executeOperation('insert', val)}
          onDelete={(val) => executeOperation('remove', val)}
          onSearch={(val) => executeOperation('search', val)}
          onReset={reset}
          onInorder={() => executeOperation('inorder')}
          onPreorder={() => executeOperation('preorder')}
          onPostorder={() => executeOperation('postorder')}
          onLevelOrder={() => executeOperation('levelOrder')}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          speedMs={speedMs}
          onSpeedChange={setSpeedMs}
        />
      </div>

      {/* Center - Canvas */}
      <div className="flex-1 min-h-[500px] xl:h-full relative glass-panel overflow-hidden shadow-2xl order-1 xl:order-2">
        <AVLCanvas root={root} currentStep={currentStep} />
        
        {/* Step-by-step indicator */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 glass-panel px-6 py-3 flex items-center gap-4 z-20 border-brand-cyan/20">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Operation</span>
            <span className="text-sm font-semibold text-brand-cyan truncate max-w-[300px]">
              {currentStep ? currentStep.message : 'Waiting for operation...'}
            </span>
          </div>
          <div className="w-px h-8 bg-white/10"></div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Step</span>
            <span className="text-sm font-mono text-brand-purple">{steps.length > 0 ? currentStepIdx + 1 : 0}/{steps.length || 0}</span>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Info & Stats */}
      <div className="w-full xl:w-80 shrink-0 xl:h-full order-3 xl:overflow-y-auto scrollbar-gutter-stable pr-1">
        <InfoPanel 
          type="avl"
          stats={stats}
          currentStep={currentStep}
          title="AVL Tree"
          description="An AVL tree is a self-balancing binary search tree where the difference between heights of left and right subtrees (Balance Factor) cannot be more than one for all nodes."
          complexity={{
            average: 'O(log n)',
            worst: 'O(log n)',
            space: 'O(n)'
          }}
        />
      </div>
    </motion.div>
  );
};
