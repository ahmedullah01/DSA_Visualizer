import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Activity, BookOpen } from 'lucide-react';

export const InfoPanel = ({ stats, currentStep, type = 'tree', title, description, complexity }) => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm shrink-0">
      
      {/* Stats Card */}
      <div className="glass-panel p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-brand-purple/10 text-brand-purple">
            <BarChart3 size={18} />
          </div>
          <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
            {type === 'avl' ? 'AVL Statistics' : type === 'tree' ? 'Tree Statistics' : 'List Statistics'}
          </h2>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-black/20 p-3 rounded-xl border border-white/5">
             <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Nodes</div>
             <div className="font-mono text-lg text-brand-cyan font-bold">{stats.nodes}</div>
          </div>
          {type === 'tree' || type === 'avl' ? (
            <div className="bg-black/20 p-3 rounded-xl border border-white/5">
               <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Height</div>
               <div className="font-mono text-lg text-brand-purple font-bold">{stats.height}</div>
            </div>
          ) : (
            <div className="bg-black/20 p-3 rounded-xl border border-white/5">
               <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Length</div>
               <div className="font-mono text-lg text-emerald-400 font-bold">{stats.length}</div>
            </div>
          )}
        </div>

        {(type === 'tree' || type === 'avl') && (
           <div className="mt-3 bg-black/20 p-3 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Root Node</div>
              <div className="font-mono text-sm text-white font-bold bg-white/10 px-2 py-0.5 rounded">
                 {stats.rootValue !== undefined ? stats.rootValue : 'None'}
              </div>
           </div>
        )}

        {type === 'avl' && (
          <div className="grid grid-cols-2 gap-3 mt-3">
             <div className="bg-black/20 p-3 rounded-xl border border-white/5">
               <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Rotations</div>
               <div className="font-mono text-lg text-amber-400 font-bold">{stats.rotations || 0}</div>
             </div>
             <div className="bg-black/20 p-3 rounded-xl border border-white/5">
               <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Status</div>
               <div className={`font-mono text-xs font-bold mt-1.5 ${stats.balanceStatus === 'Balanced' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {stats.balanceStatus || 'Balanced'}
               </div>
             </div>
             <div className="bg-black/20 p-3 rounded-xl border border-white/5 col-span-2 flex items-center justify-between">
               <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Last Rotation</div>
               <div className="font-mono text-xs text-brand-purple font-bold truncate bg-brand-purple/10 px-2 py-0.5 rounded">{stats.lastRotation || 'None'}</div>
             </div>
          </div>
        )}

        {type === 'list' && (
          <div className="grid grid-cols-2 gap-3 mt-3">
             <div className="bg-black/20 p-3 rounded-xl border border-white/5">
               <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Head</div>
               <div className="font-mono text-lg text-emerald-400 font-bold">{stats.headValue !== undefined && stats.headValue !== null ? stats.headValue : '-'}</div>
             </div>
             <div className="bg-black/20 p-3 rounded-xl border border-white/5">
               <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Tail</div>
               <div className="font-mono text-lg text-emerald-400 font-bold">{stats.tailValue !== undefined && stats.tailValue !== null ? stats.tailValue : '-'}</div>
             </div>
          </div>
        )}
      </div>

      {/* Operation Log Card */}
      <div className="glass-panel p-6 shadow-2xl min-h-[160px] flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Activity size={18} />
          </div>
          <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Live Operation</h2>
        </div>
        
        <div className="text-sm font-bold text-white mb-3 pb-3 border-b border-white/5">
          {stats.operation || 'Idle'}
        </div>
        
        <div className="flex-1 flex flex-col justify-end overflow-hidden pt-2">
          <AnimatePresence mode="wait">
            {currentStep ? (
              <motion.div 
                key={currentStep.message}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="mt-auto bg-black/20 p-4 rounded-xl border border-white/5"
              >
                <div className="inline-block px-2 py-0.5 rounded bg-brand-cyan/20 text-brand-cyan text-[10px] font-mono font-bold mb-2 uppercase tracking-wider">
                  {currentStep.action}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {currentStep.message}
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-auto flex items-center justify-center h-20 text-slate-500 text-sm italic bg-black/10 rounded-xl border border-white/5 border-dashed"
              >
                Waiting for input...
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Educational Info Card */}
      {(description || complexity) && (
        <div className="glass-panel p-6 shadow-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-brand-blue/10 text-brand-blue">
              <BookOpen size={18} />
            </div>
            <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
              {title || 'Information'}
            </h2>
          </div>

          {description && <p className="text-sm text-slate-400 leading-relaxed mb-4">{description}</p>}
          
          {complexity && (
            <div className="space-y-3 pt-4 border-t border-white/5">
               <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
                  <span className="text-slate-500">Average</span>
                  <span className="text-brand-cyan font-mono bg-brand-cyan/10 px-2 py-0.5 rounded">{complexity.average}</span>
               </div>
               <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
                  <span className="text-slate-500">Worst Case</span>
                  <span className="text-brand-purple font-mono bg-brand-purple/10 px-2 py-0.5 rounded">{complexity.worst}</span>
               </div>
               <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
                  <span className="text-slate-500">Space</span>
                  <span className="text-brand-blue font-mono bg-brand-blue/10 px-2 py-0.5 rounded">{complexity.space}</span>
               </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
