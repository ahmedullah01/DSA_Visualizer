import React from 'react';
import { motion } from 'framer-motion';

export const DirectedEdge = ({ startX, startY, endX, endY }) => {
  // We want the arrow to stop a bit before the exact center of the target node
  // Node radius is roughly 32 (w-16 h-16).
  const dx = endX - startX;
  const dy = endY - startY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance < 60) return null; // Don't draw if too close

  const nodeRadius = 32;
  const padding = 8; 
  const totalReduction = nodeRadius + padding;

  const ratio = (distance - totalReduction) / distance;
  
  const targetX = startX + dx * ratio;
  const targetY = startY + dy * ratio;

  const startRatio = totalReduction / distance;
  const actualStartX = startX + dx * startRatio;
  const actualStartY = startY + dy * startRatio;

  return (
    <g>
      <motion.line
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        x1={actualStartX}
        y1={actualStartY}
        x2={targetX}
        y2={targetY}
        stroke="#64748b"
        strokeWidth="2"
        strokeLinecap="round"
        markerEnd="url(#arrowhead)"
      />
    </g>
  );
};
