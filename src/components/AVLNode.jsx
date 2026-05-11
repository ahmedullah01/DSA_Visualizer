import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const AVLNode = ({ x, y, value, state = 'default', onHover }) => {
  const getColors = (s) => {
    switch (s) {
      case 'comparing': return { bg: '#ca8a04', border: '#fef08a', shadow: 'rgba(234, 179, 8, 0.6)' };
      case 'found': return { bg: '#16a34a', border: '#86efac', shadow: 'rgba(34, 197, 94, 0.6)' };
      case 'inserted': return { bg: '#2563eb', border: '#93c5fd', shadow: 'rgba(59, 130, 246, 0.6)' };
      case 'visit': return { bg: '#9333ea', border: '#d8b4fe', shadow: 'rgba(168, 85, 247, 0.6)' };
      case 'error': return { bg: '#dc2626', border: '#fca5a5', shadow: 'rgba(239, 68, 68, 0.6)' };
      case 'imbalance': return { bg: '#dc2626', border: '#fca5a5', shadow: '0 0 30px rgba(239, 68, 68, 0.9)' };
      default: return { bg: '#1e293b', border: '#475569', shadow: 'rgba(0, 0, 0, 0.2)' };
    }
  };

  const colors = getColors(state);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        x: x - 28, 
        y: y - 28, 
        opacity: 1, 
        scale: state !== 'default' ? 1.15 : 1,
        backgroundColor: colors.bg,
        borderColor: colors.border,
        boxShadow: state === 'imbalance' 
          ? [
              `0 0 15px ${colors.shadow}`,
              `0 0 35px ${colors.shadow}`,
              `0 0 15px ${colors.shadow}`
            ]
          : `0 0 15px ${colors.shadow}`
      }}
      exit={{ scale: 0, opacity: 0, filter: 'blur(10px)' }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 25,
        mass: 0.5,
        boxShadow: state === 'imbalance' ? { repeat: Infinity, duration: 1.5 } : {}
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      style={{
        position: 'absolute',
        width: 56,
        height: 56,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        border: '2px solid',
        zIndex: state !== 'default' ? 20 : 10,
        top: 0,
        left: 0,
        cursor: 'pointer',
        fontSize: '0.9rem',
        textShadow: '0 2px 4px rgba(0,0,0,0.5)'
      }}
    >
      <div className="select-none">{value}</div>
      
      {/* Imbalance Warning Indicator (Visual Only) */}
      <AnimatePresence>
        {state === 'imbalance' && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.4, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            style={{
              position: 'absolute',
              inset: -4,
              border: '2px solid #ef4444',
              borderRadius: '50%',
              pointerEvents: 'none'
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
