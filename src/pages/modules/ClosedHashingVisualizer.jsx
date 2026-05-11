import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useClosedHashingAnimator } from '../../hooks/useClosedHashingAnimator';
import { HashControlPanel } from '../../components/HashControlPanel';
import { HashStatsPanel } from '../../components/HashStatsPanel';
import { HashFunctionPanel } from '../../components/HashFunctionPanel';
import { ClosedHashingCanvas } from '../../components/ClosedHashingCanvas';
import { motion } from 'framer-motion';

export const ClosedHashingVisualizer = () => {
  const { type } = useParams();
  const validStrategy = type === 'quadratic' ? 'quadratic' : 'linear';
  const [size, setSize] = useState(10);

  const animator = useClosedHashingAnimator(validStrategy, size);

  // Re-initialize if strategy changes
  useEffect(() => {
    animator.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validStrategy]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col xl:flex-row w-full h-full gap-6 overflow-y-auto xl:overflow-hidden p-1"
    >
      {/* Left Sidebar - Independently Scrollable */}
      <div className="flex flex-col w-full xl:w-80 shrink-0 xl:h-full gap-5 order-2 xl:order-1 xl:overflow-y-auto scrollbar-gutter-stable custom-scrollbar pr-1 pb-6">
        <HashControlPanel 
          onInsert={(val) => animator.executeOperation('insert', val)}
          onDelete={(val) => animator.executeOperation('delete', val)}
          onSearch={(val) => animator.executeOperation('search', val)}
          onReset={animator.reset}
          isPlaying={animator.isPlaying}
          onTogglePlay={() => animator.setIsPlaying(!animator.isPlaying)}
          tableSize={size}
          onSizeChange={setSize}
        />
        <HashStatsPanel 
          stats={animator.stats} 
          currentStep={animator.currentStep} 
          steps={animator.steps}
          currentStepIdx={animator.currentStepIdx}
        />
      </div>

      {/* Center - Canvas Column */}
      <div 
        key={`canvas-${size}-${validStrategy}`}
        className="flex-1 flex flex-col gap-4 min-h-[500px] xl:h-full order-1 xl:order-2 overflow-hidden"
      >
        {/* Hash Calculation Panel */}
        <HashFunctionPanel currentStep={animator.currentStep} size={size} />

        {/* Main Visualization */}
        <div className="flex-1 relative glass-panel overflow-hidden shadow-2xl min-h-0">
          <ClosedHashingCanvas table={animator.table} currentStep={animator.currentStep} size={size} />
        </div>
      </div>
    </motion.div>
  );
};
