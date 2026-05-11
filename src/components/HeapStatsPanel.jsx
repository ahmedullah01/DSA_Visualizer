import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, BarChart3, Activity } from 'lucide-react';

export const HeapStatsPanel = ({ stats, currentStep, type }) => {
  return (
    <div className="flex flex-col gap-6 p-6 glass-panel shadow-2xl h-full">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-brand-purple/10 text-brand-purple shadow-lg shadow-brand-purple/5">
          <BarChart3 size={20} />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">Statistics</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Type" value={type === 'min' ? 'Min Heap' : 'Max Heap'} color="text-brand-cyan" />
        <StatCard label="Nodes" value={stats.nodes} color="text-white" />
        <StatCard label="Height" value={stats.height} color="text-brand-purple" />
        <StatCard label="Swaps" value={stats.swaps} color="text-amber-400" />
        <StatCard label="Root" value={stats.rootValue !== null && stats.rootValue !== undefined ? stats.rootValue : '-'} color="text-brand-cyan font-bold bg-brand-cyan/10 px-2 py-0.5 rounded w-max" />
        <StatCard label="Property" value={stats.property} color="text-emerald-400" />
      </div>

      <div className="h-px bg-white/5 my-2"></div>

      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center gap-2 mb-4 text-emerald-400">
          <Activity size={16} />
          <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Operation Feed</span>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          <AnimatePresence mode="popLayout">
            {currentStep ? (
              <motion.div
                key={currentStep.message}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-4 rounded-xl bg-black/20 border border-white/5"
              >
                <div className="text-[10px] uppercase font-bold text-brand-cyan mb-1.5 tracking-wider inline-block bg-brand-cyan/10 px-2 py-0.5 rounded">
                  {currentStep.action}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {currentStep.message}
                </p>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-32 text-center opacity-50 bg-black/10 rounded-xl border border-white/5 border-dashed">
                <Info size={24} className="mb-2 text-slate-400" />
                <p className="text-xs text-slate-400">No active operation.<br/>Select an action to start.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, color }) => (
  <div className="bg-black/20 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest mb-1">{label}</span>
    <span className={`text-lg font-mono ${color}`}>{value}</span>
  </div>
);
