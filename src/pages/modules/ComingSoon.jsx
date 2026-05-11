import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export const ComingSoon = ({ title }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex w-full h-full items-center justify-center relative rounded-3xl border border-slate-800/60 bg-slate-900/30 backdrop-blur-md overflow-hidden shadow-2xl"
    >
      <div className="flex flex-col items-center gap-4 text-center p-8">
        <div className="w-20 h-20 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-2">
          <Clock size={40} className="text-indigo-400" />
        </div>
        <h2 className="text-3xl font-extrabold text-white">{title}</h2>
        <p className="text-slate-400 max-w-sm">
          This interactive module is currently under development. Check back later for updates!
        </p>
      </div>
    </motion.div>
  );
};
