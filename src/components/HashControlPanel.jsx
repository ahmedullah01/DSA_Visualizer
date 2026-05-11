import React, { useState } from 'react';
import { Plus, Trash2, Search, RotateCcw, Sparkles, Settings2 } from 'lucide-react';

export const HashControlPanel = ({ 
  onInsert, 
  onDelete, 
  onSearch, 
  onReset, 
  isPlaying, 
  onTogglePlay, 
  tableSize,
  onSizeChange
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleAction = (e, action) => {
    e.preventDefault();
    if (!inputValue) return;
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) return;

    if (action === 'insert') onInsert(val);
    else if (action === 'search') onSearch(val);
    else if (action === 'delete') onDelete(val);

    setInputValue('');
  };

  return (
    <div className="glass-panel p-6 flex flex-col gap-6 w-full shadow-2xl relative overflow-hidden group bg-slate-900/40 border-slate-700/50 backdrop-blur-xl">
      {/* Accent Background Glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-cyan/20 blur-2xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>

      {/* Table Configuration */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-brand-purple/20 text-brand-purple shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Settings2 size={20} />
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Configuration</h2>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] uppercase font-bold text-slate-300 tracking-[0.2em]">
              Table Size <span className="text-brand-purple">(2–10)</span>
            </label>
            <span className="text-[10px] font-black font-mono text-brand-purple tracking-widest bg-brand-purple/20 px-3 py-1 rounded-full border border-brand-purple/30">
              {tableSize}
            </span>
          </div>
          <input
            type="range"
            min="2"
            max="10"
            step="1"
            value={tableSize}
            onChange={(e) => onSizeChange(parseInt(e.target.value, 10))}
            className="w-full accent-brand-purple h-2 bg-slate-800/50 rounded-lg appearance-none cursor-pointer transition-all border border-slate-700/30"
          />
          <div className="flex justify-between px-0.5">
            {[2,3,4,5,6,7,8,9,10].map(n => (
              <span key={n} className={`text-[9px] font-mono font-bold transition-colors ${tableSize === n ? 'text-brand-purple' : 'text-slate-700'}`}>{n}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent w-full my-1"></div>

      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-brand-cyan/20 text-brand-cyan shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          <Sparkles size={20} />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">Operations</h2>
      </div>

      <div className="space-y-4">
        <form onSubmit={(e) => handleAction(e, 'insert')}>
          <label className="text-[10px] uppercase font-bold text-slate-300 tracking-[0.2em] mb-2 block ml-1">
            Input Value
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g. 42"
              className="flex-1 bg-slate-950/40 border border-slate-700/50 rounded-xl px-4 py-3.5 text-white outline-none focus:border-brand-cyan/60 focus:ring-1 focus:ring-brand-cyan/30 transition-all font-mono shadow-inner placeholder:text-slate-500 text-sm"
            />
          </div>
        </form>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={(e) => handleAction(e, 'insert')}
            className="flex items-center justify-center gap-2 glass-button-cyan py-3 text-sm font-bold group/btn col-span-2 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            <Plus size={16} className="text-brand-cyan group-hover/btn:scale-110 transition-transform" /> Insert Value
          </button>
          
          <button
            onClick={(e) => handleAction(e, 'delete')}
            className="flex items-center justify-center gap-2 glass-button py-3 text-sm font-bold group/btn border-slate-700/50 hover:border-rose-500/50"
          >
            <Trash2 size={16} className="text-rose-400 group-hover/btn:scale-110 transition-transform" /> Delete
          </button>
          
          <button
            onClick={(e) => handleAction(e, 'search')}
            className="flex items-center justify-center gap-2 glass-button py-3 text-sm font-bold group/btn border-slate-700/50 hover:border-amber-500/50"
          >
            <Search size={16} className="text-amber-400 group-hover/btn:scale-110 transition-transform" /> Search
          </button>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent w-full my-1"></div>

      <div className="flex gap-3">
        <button 
          onClick={onTogglePlay} 
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all text-xs font-black uppercase tracking-widest border ${
            isPlaying 
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-400 hover:bg-amber-500 hover:text-white shadow-lg shadow-amber-500/10' 
              : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500 hover:text-white shadow-lg shadow-emerald-500/10'
          }`}
        >
          {isPlaying ? 'Pause' : 'Resume'}
        </button>
        <button 
          onClick={onReset}
          className="flex items-center justify-center p-3 bg-slate-800/40 border border-slate-700/50 hover:bg-rose-500/20 hover:border-rose-500/50 hover:text-rose-400 text-slate-400 rounded-xl transition-all duration-300 shadow-xl"
          title="Reset Hash Table"
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
};


