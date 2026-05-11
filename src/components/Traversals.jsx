import React from 'react';
import { Network } from 'lucide-react';

export const Traversals = ({ onTraverse }) => {
  return (
    <div className="glass-panel p-6 flex flex-col gap-4 relative z-20 w-full mt-6 shadow-2xl">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-lg bg-brand-purple/10 text-brand-purple shadow-lg shadow-brand-purple/5">
          <Network size={18} />
        </div>
        <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Traversals</h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => onTraverse('inorder')}
          className="glass-button py-2.5 text-xs font-bold uppercase tracking-widest hover:text-brand-cyan hover:border-brand-cyan/30 group"
        >
          Inorder
        </button>
        <button 
          onClick={() => onTraverse('preorder')}
          className="glass-button py-2.5 text-xs font-bold uppercase tracking-widest hover:text-brand-cyan hover:border-brand-cyan/30 group"
        >
          Preorder
        </button>
        <button 
          onClick={() => onTraverse('postorder')}
          className="glass-button py-2.5 text-xs font-bold uppercase tracking-widest hover:text-brand-cyan hover:border-brand-cyan/30 group"
        >
          Postorder
        </button>
        <button 
          onClick={() => onTraverse('levelOrder')}
          className="glass-button py-2.5 text-xs font-bold uppercase tracking-widest hover:text-brand-cyan hover:border-brand-cyan/30 group"
        >
          Level Order
        </button>
      </div>
    </div>
  );
};
