import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader({ setLoading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
          }, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [setLoading]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: progress >= 100 ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-bg"
    >
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-accent-blue/20 blur-xl pointer-events-none rounded-full" />
        
        <div className="text-accent-blue font-mono text-xl mb-6 tracking-[0.3em] uppercase drop-shadow-[0_0_10px_rgba(56,189,248,0.8)] z-10 relative">
          System Init
        </div>
      </div>
      
      <div className="w-80 h-[2px] bg-dark-surface rounded-full overflow-hidden relative z-10">
        <motion.div
          className="h-full bg-gradient-to-r from-accent-blue to-accent-red"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </div>
      <div className="mt-4 text-white/40 font-mono text-sm tracking-widest z-10">
        {Math.min(progress, 100)}%
      </div>
    </motion.div>
  );
}
