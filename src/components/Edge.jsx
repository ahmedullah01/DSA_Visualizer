import React from 'react';
import { motion } from 'framer-motion';

export const Edge = ({ startX, startY, endX, endY }) => {
  return (
    <motion.line
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
      x1={startX}
      y1={startY}
      x2={endX}
      y2={endY}
      stroke="#475569"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
};
