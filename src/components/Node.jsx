import React from 'react';
import { motion } from 'framer-motion';

export const Node = ({ x, y, value, state = 'default' }) => {
  const getColors = (s) => {
    switch (s) {
      case 'comparing': return { bg: 'rgba(217, 119, 6, 0.2)', border: '#f59e0b', shadow: 'rgba(245, 158, 11, 0.4)', text: '#fbbf24' };
      case 'found': return { bg: 'rgba(16, 185, 129, 0.2)', border: '#10b981', shadow: 'rgba(16, 185, 129, 0.4)', text: '#34d399' };
      case 'inserted': return { bg: 'rgba(34, 211, 238, 0.2)', border: '#22d3ee', shadow: 'rgba(34, 211, 238, 0.4)', text: '#67e8f9' };
      case 'visit': return { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', shadow: 'rgba(139, 92, 246, 0.4)', text: '#c4b5fd' };
      case 'error': return { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', shadow: 'rgba(239, 68, 68, 0.4)', text: '#fca5a5' };
      default: return { bg: 'rgba(30, 41, 59, 0.6)', border: 'rgba(255, 255, 255, 0.1)', shadow: 'transparent', text: '#f8fafc' };
    }
  };

  const colors = getColors(state);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        x: x - 24, 
        y: y - 24, 
        opacity: 1, 
        scale: state !== 'default' ? 1.1 : 1,
        backgroundColor: colors.bg,
        borderColor: colors.border,
        boxShadow: `0 0 25px ${colors.shadow}`,
        color: colors.text
      }}
      exit={{ scale: 0, opacity: 0, filter: 'blur(10px)' }}
      transition={{ 
        type: 'spring', 
        stiffness: 400, 
        damping: 30,
        mass: 0.8
      }}
      style={{
        position: 'absolute',
        width: 48,
        height: 48,
        borderRadius: '16px', // Squircle-like shape
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '700',
        fontSize: '1rem',
        border: '1.5px solid',
        zIndex: state !== 'default' ? 30 : 10,
        top: 0,
        left: 0,
        backdropBlur: '12px'
      }}
    >
      {value}
      {state !== 'default' && (
        <motion.div
          layoutId={`glow-${value}`}
          className="absolute inset-0 rounded-[16px] blur-md opacity-40 pointer-events-none"
          style={{ backgroundColor: colors.border }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
};
