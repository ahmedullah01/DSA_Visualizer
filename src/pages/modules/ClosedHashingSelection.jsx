import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, IterationCcw, ChevronRight } from 'lucide-react';

const closedHashingTypes = [
  {
    id: 'linear',
    title: 'Linear Probing',
    description: 'Resolves collisions by sequentially checking the next consecutive slots until an empty one is found. Prone to primary clustering.',
    icon: <ArrowRight size={32} />,
    color: 'from-brand-cyan to-brand-blue',
    shadow: 'shadow-brand-cyan/20'
  },
  {
    id: 'quadratic',
    title: 'Quadratic Probing',
    description: 'Resolves collisions by checking slots at quadratically increasing intervals (1, 4, 9...). Reduces primary clustering but subject to secondary clustering.',
    icon: <IterationCcw size={32} />,
    color: 'from-brand-purple to-pink-600',
    shadow: 'shadow-brand-purple/20'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export const ClosedHashingSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full flex flex-col items-center justify-start pt-24 pb-12 p-6 relative overflow-y-auto overflow-x-hidden">
      <div className="z-10 flex flex-col items-center max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent tracking-tighter">
            Probing Sequence
          </h2>
          <p className="text-slate-400 text-lg opacity-70">Select the probing strategy to be used when resolving index collisions.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full"
        >
          {closedHashingTypes.map((type) => (
            <motion.div
              key={type.id}
              variants={itemVariants}
              whileHover={{ y: -12, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/visualizer/hashing/closed/${type.id}`)}
              className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-10 flex flex-col items-center text-center cursor-pointer transition-all duration-500 hover:border-brand-cyan/40 hover:shadow-2xl group"
            >
              {/* Internal Glow */}
              <div className={`absolute -inset-10 bg-gradient-to-br ${type.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700 rounded-full`} />
              
              <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-slate-400 group-hover:text-brand-cyan group-hover:scale-110 group-hover:bg-brand-cyan group-hover:text-black transition-all duration-500 shadow-2xl relative z-10">
                {type.icon}
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-4 relative z-10 tracking-tight group-hover:text-brand-cyan transition-colors">{type.title}</h3>
              <p className="text-slate-400 text-base leading-relaxed mb-10 relative z-10 opacity-80">
                {type.description}
              </p>

              <div className="mt-auto flex items-center gap-2 text-brand-cyan text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 relative z-10">
                Initialize Environment <ChevronRight size={18} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
