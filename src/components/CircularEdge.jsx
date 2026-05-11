import React from 'react';
import { motion } from 'framer-motion';

export const CircularEdge = ({ startX, startY, endX, endY, isDashed }) => {
  const nodeRadius = 32;
  const padding = 8;
  const totalReduction = nodeRadius + padding;

  // We are drawing an edge from Tail to Head.
  // The Tail is at startX, startY. The Head is at endX, endY.
  // We want to draw a curved path over the nodes.
  
  // Starting point: top middle of Tail node
  const sx = startX;
  const sy = startY - totalReduction;
  
  // Ending point: top middle of Head node
  const ex = endX;
  const ey = endY - totalReduction;

  // Control points for a cubic bezier curve sweeping upwards
  // The further apart the nodes, the higher the curve goes
  const dx = Math.abs(ex - sx);
  const archHeight = Math.max(100, dx * 0.3);

  const cx1 = sx;
  const cy1 = sy - archHeight;
  
  const cx2 = ex;
  const cy2 = ey - archHeight;

  const pathD = `M ${sx} ${sy} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${ex} ${ey}`;

  return (
    <g>
      
      <motion.path
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        d={pathD}
        fill="transparent"
        stroke="#64748b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={isDashed ? "5,5" : "none"}
        markerEnd="url(#arrowhead-circular)"
      />
    </g>
  );
};
