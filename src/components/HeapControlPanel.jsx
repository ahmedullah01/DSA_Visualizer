import React, { useState } from 'react';
import { Plus, Trash2, Search, RotateCcw, Play, Pause, FastForward, Sparkles } from 'lucide-react';

export const HeapControlPanel = ({ 
  type, 
  onInsert, 
  onExtract, 
  onSearch, 
  onBuild, 
  onReset, 
  isPlaying, 
  onTogglePlay, 
  speedMs, 
  onSpeedChange 
}) => {
  const [insertVal, setInsertVal] = useState('');
  const [searchVal, setSearchVal] = useState('');

  const handleInsert = (e) => {
    e.preventDefault();
    if (insertVal !== '') {
      onInsert(insertVal);
      setInsertVal('');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal !== '') {
      onSearch(searchVal);
      setSearchVal('');
    }
  };

  const extractLabel = type === 'min' ? 'Extract Min' : 'Extract Max';

  return (
    <div className="glass-panel p-6 flex flex-col gap-6 w-full shadow-2xl relative overflow-hidden group">
      {/* Accent Background Glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-cyan/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-brand-cyan/10 text-brand-cyan shadow-lg shadow-brand-cyan/5">
          <Sparkles size={20} />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">Operations</h2>
      </div>

      {/* Operation Forms */}
      <div className="space-y-4">
        <form onSubmit={handleInsert}>
          <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-2 block ml-1">
            Insert Value
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={insertVal}
              onChange={(e) => setInsertVal(e.target.value)}
              placeholder="e.g. 42"
              className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-slate-100 outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/20 transition-all font-mono shadow-inner placeholder:text-slate-600 text-sm"
            />
            <button
              type="submit"
              className="px-4 glass-button flex items-center justify-center group/btn"
            >
              <Plus size={18} className="text-brand-cyan group-hover/btn:scale-110 transition-transform" />
            </button>
          </div>
        </form>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onExtract}
            className="flex items-center justify-center gap-2 glass-button py-3 text-sm font-bold group/btn col-span-2"
          >
            <Trash2 size={16} className="text-rose-400 group-hover/btn:scale-110 transition-transform" /> {extractLabel}
          </button>

          <button
            onClick={onBuild}
            className="flex items-center justify-center gap-2 glass-button py-3 text-sm font-bold group/btn col-span-2"
          >
            <FastForward size={16} className="text-brand-purple group-hover/btn:translate-x-1 transition-transform" /> Build Random Heap
          </button>
        </div>

        <form onSubmit={handleSearch}>
          <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] mb-2 block ml-1">
            Search Value
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Value..."
              className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-slate-100 outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/20 transition-all font-mono shadow-inner placeholder:text-slate-600 text-sm"
            />
            <button
              type="submit"
              className="px-4 glass-button flex items-center justify-center group/btn"
            >
              <Search size={18} className="text-amber-400 group-hover/btn:scale-110 transition-transform" />
            </button>
          </div>
        </form>
      </div>

      <div className="h-px bg-white/5 w-full my-1"></div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">Simulation Speed</label>
            <span className="text-[10px] font-black font-mono text-brand-purple tracking-widest bg-brand-purple/10 px-2 py-0.5 rounded-full">
              {speedMs}MS
            </span>
          </div>
          <input 
            type="range" 
            min="200" max="2000" step="100" 
            value={speedMs} 
            onChange={(e) => onSpeedChange(Number(e.target.value))} 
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
            onClick={onReset}
            className="flex items-center justify-center p-3 bg-white/5 border border-white/10 hover:bg-rose-500 hover:border-rose-400 hover:text-white text-slate-400 rounded-xl transition-all duration-300 shadow-xl"
            title="Reset Heap"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
