import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ArrayRenderer = ({ elements, activeIndices, statusMessage }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full space-y-8">
      <div className="text-2xl font-semibold text-white/90 h-10">{statusMessage}</div>
      <div className="flex flex-row flex-wrap items-center justify-center gap-4 p-8">
        <AnimatePresence>
          {elements.map((val, idx) => {
            const isActive = activeIndices.includes(idx);
            return (
              <motion.div
                key={`${idx}-${val}`}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  y: isActive ? -10 : 0, 
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isActive ? '#f43f5e' : '#3b82f6', // rose-500 highlighting vs blue-500
                }}
                exit={{ opacity: 0, y: -20, scale: 0.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex items-center justify-center w-16 h-16 rounded-lg shadow-lg"
              >
                <span className="text-xl font-bold text-white">{val}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Extremely basic BST visualizer (using divs mapped to flex containers)
const BSTNode = ({ node, activeNodeId }) => {
  if (!node) return null;
  const isActive = node.id === activeNodeId;
  return (
    <div className="flex flex-col items-center">
      <motion.div
        animate={{
          scale: isActive ? 1.2 : 1,
          backgroundColor: isActive ? '#f59e0b' : '#10b981', // amber vs emerald
        }}
        className="z-10 flex items-center justify-center w-14 h-14 rounded-full shadow-lg text-white font-bold text-lg border-4 border-white/20"
      >
        {node.val}
      </motion.div>
      <div className="flex flex-row items-start justify-center gap-8 mt-4 pt-4 border-t-2 border-white/20 px-4">
        {(node.left || node.right) && (
          <>
            <div className="flex-1 flex justify-end">
              {node.left && <BSTNode node={node.left} activeNodeId={activeNodeId} />}
            </div>
            <div className="flex-1 flex justify-start">
              {node.right && <BSTNode node={node.right} activeNodeId={activeNodeId} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const BSTRenderer = ({ root, activeNodeId, statusMessage }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full space-y-8 overflow-auto pt-10">
      <div className="text-2xl font-semibold text-white/90 h-10">{statusMessage}</div>
      <div className="flex items-start justify-center min-w-full">
        {root ? <BSTNode node={root} activeNodeId={activeNodeId} /> : <div className="text-slate-500 italic">Empty Tree</div>}
      </div>
    </div>
  );
};

export const Visualizer = ({ type, data, activeIndices, activeNodeId, statusMessage }) => {
  if (!data) return <div className="flex items-center justify-center h-full text-white/50 text-xl font-mono">Select a data structure and valid state.</div>;

  if (type === 'Array') {
    return <ArrayRenderer elements={data.elements || []} activeIndices={activeIndices} statusMessage={statusMessage} />;
  } else if (type === 'BST') {
    return <BSTRenderer root={data.root} activeNodeId={activeNodeId} statusMessage={statusMessage} />;
  }

  return <div className="flex items-center justify-center h-full text-red-500">Visualization for {type} not implemented rendering yet.</div>;
};
