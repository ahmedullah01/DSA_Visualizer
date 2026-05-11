import React from 'react';
import { motion } from 'framer-motion';

export const BidirectionalEdge = ({ startX, startY, endX, endY, isDashed }) => {
  const dx = endX - startX;
  const dy = endY - startY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance < 60) return null;

  const nodeRadius = 32;
  const padding = 8; 
  const totalReduction = nodeRadius + padding;

  const ratio = (distance - totalReduction) / distance;
  const targetX = startX + dx * ratio;
  const targetY = startY + dy * ratio;

  const startRatio = totalReduction / distance;
  const actualStartX = startX + dx * startRatio;
  const actualStartY = startY + dy * startRatio;

  // We will draw two separate lines, slightly offset, to represent next and prev pointers.
  // The normal vector: (-dy/distance, dx/distance)
  const nx = -dy / distance;
  const ny = dx / distance;
  
  const offset = 6; // distance between the two lines

  const nextStartX = actualStartX + nx * offset;
  const nextStartY = actualStartY + ny * offset;
  const nextEndX = targetX + nx * offset;
  const nextEndY = targetY + ny * offset;

  const prevStartX = actualStartX - nx * offset;
  const prevStartY = actualStartY - ny * offset;
  const prevEndX = targetX - nx * offset;
  const prevEndY = targetY - ny * offset;

  return (
    <g>
      <defs>
        <marker
          id="arrowhead-next"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
        </marker>
        <marker
          id="arrowhead-prev"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
        </marker>
      </defs>
      
      {/* Next pointer (left to right) */}
      <motion.line
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        x1={nextStartX}
        y1={nextStartY}
        x2={nextEndX}
        y2={nextEndY}
        stroke="#64748b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={isDashed ? "5,5" : "none"}
        markerEnd="url(#arrowhead-next)"
      />

      {/* Prev pointer (right to left) */}
      <motion.line
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeInOut", delay: 0.1 }}
        x1={prevEndX}
        y1={prevEndY}
        x2={prevStartX}
        y2={prevStartY}
        stroke="#64748b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={isDashed ? "5,5" : "none"}
        markerEnd="url(#arrowhead-prev)"
      />
    </g>
  );
};
