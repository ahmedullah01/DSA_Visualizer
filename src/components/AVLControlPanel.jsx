import React, { useState } from 'react';
import { Plus, Trash2, Search, RotateCcw, Play, Pause, Sparkles } from 'lucide-react';

export const AVLControlPanel = ({ 
  onInsert, 
  onDelete, 
  onSearch, 
  onReset,
  onInorder,
  onPreorder,
  onPostorder,
  onLevelOrder,
  isPlaying, 
  onTogglePlay,
  speedMs,
  onSpeedChange
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleAction = (action) => {
    if (!inputValue && !['reset', 'inorder', 'preorder', 'postorder', 'levelOrder'].includes(action)) return;
    const val = parseInt(inputValue, 10);
    if (isNaN(val) && !['reset', 'inorder', 'preorder', 'postorder', 'levelOrder'].includes(action)) return;
    
    switch (action) {
      case 'insert': onInsert(val); break;
      case 'delete': onDelete(val); break;
      case 'search': onSearch(val); break;
      case 'reset': onReset(); break;
      case 'inorder': onInorder(); break;
      case 'preorder': onPreorder(); break;
      case 'postorder': onPostorder(); break;
      case 'levelOrder': onLevelOrder(); break;
    }
    setInputValue('');
  };

  return (
    <div className="glass-panel p-6 flex flex-col gap-6 w-full shadow-2xl relative overflow-hidden group">
      {/* Accent Background Glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-cyan/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-brand-cyan/10 text-brand-cyan shadow-lg shadow-brand-cyan/5">
          <Sparkles size={20} />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">AVL Operations</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-2 block ml-1">
            Input Value
          </label>
          <input 
            type="number" 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAction('insert')}
            placeholder="e.g. 42"
            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-slate-100 outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/20 transition-all font-mono shadow-inner placeholder:text-slate-600 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => handleAction('insert')} 
            className="flex items-center justify-center gap-2 glass-button py-3 text-sm font-bold group/btn"
          >
            <Plus size={16} className="text-brand-cyan group-hover/btn:scale-110 transition-transform" /> Insert
          </button>
          <button 
            onClick={() => handleAction('delete')} 
            className="flex items-center justify-center gap-2 glass-button py-3 text-sm font-bold group/btn"
          >
            <Trash2 size={16} className="text-rose-400 group-hover/btn:scale-110 transition-transform" /> Delete
          </button>
          <button 
            onClick={() => handleAction('search')} 
            className="flex items-center justify-center gap-2 glass-button py-3 text-sm font-bold col-span-2 group/btn"
          >
            <Search size={16} className="text-amber-400 group-hover/btn:scale-110 transition-transform" /> Search Node
          </button>
        </div>
      </div>

      <div className="h-px bg-white/5 w-full my-1"></div>

      <div className="space-y-4">
        <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-2 block ml-1">Traversals</label>
        <div className="grid grid-cols-2 gap-3">
           <button onClick={() => handleAction('inorder')} className="text-xs font-bold glass-button py-2.5 hover:text-brand-cyan transition-colors uppercase tracking-widest">Inorder</button>
           <button onClick={() => handleAction('preorder')} className="text-xs font-bold glass-button py-2.5 hover:text-brand-cyan transition-colors uppercase tracking-widest">Preorder</button>
           <button onClick={() => handleAction('postorder')} className="text-xs font-bold glass-button py-2.5 hover:text-brand-cyan transition-colors uppercase tracking-widest">Postorder</button>
           <button onClick={() => handleAction('levelOrder')} className="text-xs font-bold glass-button py-2.5 hover:text-brand-cyan transition-colors uppercase tracking-widest">LevelOrder</button>
        </div>
      </div>

      <div className="h-px bg-white/5 w-full my-1"></div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">Simulation Speed</label>
            <span className="text-[10px] font-black font-mono text-brand-purple tracking-widest bg-brand-purple/10 px-2 py-0.5 rounded-full">
              {2000 - speedMs}MS
            </span>
          </div>
          <input 
            type="range" 
            min="100" max="1900" step="100" 
            value={2000 - speedMs} 
            onChange={(e) => onSpeedChange(2000 - parseInt(e.target.value))} 
            className="w-full accent-brand-purple h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer hover:accent-brand-cyan transition-all"
          />
        </div>

        <div className="flex gap-3">
          <button 
            onClick={onTogglePlay} 
            className={`
              flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all text-xs font-black uppercase tracking-widest border
              ${isPlaying 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-white shadow-lg shadow-amber-500/10' 
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500 hover:text-white shadow-lg shadow-emerald-500/10'}
            `}
          >
            {isPlaying ? <><Pause size={18} fill="currentColor" /> Pause</> : <><Play size={18} fill="currentColor" /> Resume Simulation</>}
          </button>
          <button 
            onClick={() => handleAction('reset')} 
            className="flex items-center justify-center p-3 bg-white/5 border border-white/10 hover:bg-rose-500 hover:border-rose-400 hover:text-white text-slate-400 rounded-xl transition-all duration-300 shadow-xl"
            title="Reset Tree"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
