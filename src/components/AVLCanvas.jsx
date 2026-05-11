import React, { useMemo, useRef, useEffect, useState, useCallback } from 'react';
import { useEventListener } from '../hooks/useEventListener';
import { AVLNode } from './AVLNode';
import { DirectedEdge } from './DirectedEdge';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const calculateAVLLayout = (root) => {
  if (!root) return { nodes: [], edges: [], width: 0, height: 0 };

  const HORIZONTAL_SPACING = 80;
  const VERTICAL_SPACING = 110;
  const NODE_RADIUS = 28;

  const nodes = [];
  const edges = [];
  
  let currentXIndex = 0;
  const xIndices = {};
  
  const assignIndices = (node) => {
    if (!node) return;
    assignIndices(node.left);
    xIndices[node.id] = currentXIndex++;
    assignIndices(node.right);
  };
  assignIndices(root);

  const traverse = (node, depth, parentValue = 'None') => {
    if (!node) return null;

    const visualNode = {
      id: node.id,
      value: node.value,
      height: node.height,
      bf: node.getBalance(),
      parentValue,
      leftChildValue: node.left ? node.left.value : 'None',
      rightChildValue: node.right ? node.right.value : 'None',
      x: xIndices[node.id] * HORIZONTAL_SPACING,
      y: depth * VERTICAL_SPACING,
      level: depth
    };
    nodes.push(visualNode);

    if (node.left) {
      edges.push({
        id: `${node.id}-${node.left.id}`,
        startX: visualNode.x,
        startY: visualNode.y + NODE_RADIUS,
        endX: xIndices[node.left.id] * HORIZONTAL_SPACING,
        endY: (depth + 1) * VERTICAL_SPACING - NODE_RADIUS
      });
      traverse(node.left, depth + 1, node.value);
    }

    if (node.right) {
      edges.push({
        id: `${node.id}-${node.right.id}`,
        startX: visualNode.x,
        startY: visualNode.y + NODE_RADIUS,
        endX: xIndices[node.right.id] * HORIZONTAL_SPACING,
        endY: (depth + 1) * VERTICAL_SPACING - NODE_RADIUS
      });
      traverse(node.right, depth + 1, node.value);
    }
  };

  traverse(root, 0);

  const PADDING_X = 200;
  const PADDING_Y = 120;

  nodes.forEach(n => { n.x += PADDING_X; n.y += PADDING_Y; });
  edges.forEach(e => { e.startX += PADDING_X; e.startY += PADDING_Y; e.endX += PADDING_X; e.endY += PADDING_Y; });

  const totalWidth = currentXIndex > 0 ? (currentXIndex - 1) * HORIZONTAL_SPACING : 0;
  const maxDepth = nodes.reduce((max, n) => Math.max(max, n.level), 0);

  return { 
    nodes, 
    edges, 
    width: totalWidth + PADDING_X * 2, 
    height: maxDepth * VERTICAL_SPACING + PADDING_Y * 2 
  };
};

const Tooltip = ({ node, x, y }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9, y: 10 }}
    className="absolute z-50 glass-panel p-4 min-w-[180px] pointer-events-none border-brand-cyan/30 shadow-2xl"
    style={{ left: x + 40, top: y - 60 }}
  >
    <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2 border-b border-white/5 pb-1">
      Node Details
    </div>
    <div className="space-y-1.5">
      <div className="flex justify-between gap-4">
        <span className="text-[10px] text-slate-400 uppercase">Value</span>
        <span className="text-xs font-mono font-bold text-white">{node.value}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-[10px] text-slate-400 uppercase">Height</span>
        <span className="text-xs font-mono font-bold text-brand-cyan">{node.height}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-[10px] text-slate-400 uppercase">Balance</span>
        <span className={`text-xs font-mono font-bold ${Math.abs(node.bf) > 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
          {node.bf}
        </span>
      </div>
      <div className="h-px bg-white/5 my-2"></div>
      <div className="flex justify-between gap-4">
        <span className="text-[10px] text-slate-400 uppercase text-[9px]">Parent</span>
        <span className="text-xs font-mono font-bold text-slate-300">{node.parentValue}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-[10px] text-slate-400 uppercase text-[9px]">L Child</span>
        <span className="text-xs font-mono font-bold text-slate-400">{node.leftChildValue}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-[10px] text-slate-400 uppercase text-[9px]">R Child</span>
        <span className="text-xs font-mono font-bold text-slate-400">{node.rightChildValue}</span>
      </div>
    </div>
  </motion.div>
);

const WarningPopup = ({ message, x, y }) => (
  <motion.div
    initial={{ opacity: 0, y: 0, scale: 0.5 }}
    animate={{ opacity: 1, y: -80, scale: 1 }}
    exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
    className="absolute z-[60] bg-rose-500/90 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-[0_0_40px_rgba(244,63,94,0.6)] border border-rose-400/50 backdrop-blur-md pointer-events-none whitespace-nowrap"
    style={{ left: x, top: y, x: '-50%' }}
  >
    <div className="flex items-center gap-2">
      <span className="text-lg">⚠️</span> {message}
    </div>
  </motion.div>
);

export const AVLCanvas = ({ root, currentStep }) => {
  const { nodes, edges, width, height } = useMemo(() => calculateAVLLayout(root), [root]);
  const [hoveredNodeId, setHoveredNodeId] = useState(null);

  const containerRef = useRef(null);
  const scaleMV = useMotionValue(1);
  const xMV = useMotionValue(0);
  const yMV = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.5 };
  const scale = useSpring(scaleMV, springConfig);
  const xOffset = useSpring(xMV, springConfig);
  const yOffset = useSpring(yMV, springConfig);

  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const contentWidth = Math.max(width, 1000);
      const contentHeight = Math.max(height, 600);
      const initialScale = Math.min(rect.width / contentWidth, rect.height / contentHeight, 1) * 0.9;
      scaleMV.set(initialScale);
      xMV.set((rect.width - contentWidth * initialScale) / 2);
      yMV.set((rect.height - contentHeight * initialScale) / 2);
    }
  }, [width, height]);

  const handleWheel = useCallback((e) => {
    const container = containerRef.current;
    if (!container) return;
    e.preventDefault();
    if (e.shiftKey) {
      xMV.set(xMV.get() - e.deltaX);
      yMV.set(yMV.get() - e.deltaY);
    } else {
      const zoomSensitivity = 0.003;
      const delta = -e.deltaY * zoomSensitivity;
      let newScale = scaleMV.get() * Math.exp(delta);
      newScale = Math.max(0.1, Math.min(newScale, 4));
      const rect = container.getBoundingClientRect();
      const cursorX = e.clientX - rect.left;
      const cursorY = e.clientY - rect.top;
      const currentX = xMV.get();
      const currentY = yMV.get();
      const currentScale = scaleMV.get();
      const newX = cursorX - (cursorX - currentX) * (newScale / currentScale);
      const newY = cursorY - (cursorY - currentY) * (newScale / currentScale);
      scaleMV.set(newScale);
      xMV.set(newX);
      yMV.set(newY);
    }
  }, [xMV, yMV, scaleMV]);

  useEventListener('wheel', handleWheel, containerRef, { passive: false });

  const isDragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  const onPointerDown = useCallback((e) => {
    if (e.target.closest('.node-element')) return; 
    isDragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    if (containerRef.current) containerRef.current.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    xMV.set(xMV.get() + dx);
    yMV.set(yMV.get() + dy);
    lastPointer.current = { x: e.clientX, y: e.clientY };
  }, []);

  const onPointerUp = useCallback((e) => {
    isDragging.current = false;
    if (containerRef.current) containerRef.current.releasePointerCapture(e.pointerId);
  }, []);

  // Cleanup pointer capture on unmount
  useEffect(() => {
    return () => {
      isDragging.current = false;
    };
  }, []);

  const getNodeState = (nodeId) => {
    if (!currentStep) return 'default';
    if (currentStep.nodeId === nodeId) {
      switch (currentStep.action) {
        case 'COMPARE': return 'comparing';
        case 'FOUND': return 'found';
        case 'INSERT_NODE': return 'inserted';
        case 'VISIT': return 'visit';
        case 'ERROR': return 'error';
        case 'DETECT_IMBALANCE': return 'imbalance';
        case 'UPDATE_HEIGHT': return 'comparing';
        case 'CALCULATE_BALANCE': return 'comparing';
        case 'ROTATE_LEFT':
        case 'ROTATE_RIGHT': return 'visit';
        case 'REPOSITION_SUBTREE': return 'inserted';
        default: return 'default';
      }
    }
    return 'default';
  };

  const hoveredNode = nodes.find(n => n.id === hoveredNodeId);
  const imbalanceStep = currentStep?.action === 'DETECT_IMBALANCE' ? currentStep : null;
  const imbalanceNode = nodes.find(n => n.id === imbalanceStep?.nodeId);

  return (
    <div 
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="w-full h-full bg-slate-950/20 overflow-hidden cursor-grab active:cursor-grabbing touch-none"
    >
      <motion.div 
        style={{ 
          x: xOffset, 
          y: yOffset, 
          scale, 
          originX: 0, 
          originY: 0,
          width: Math.max(width, 1000), 
          height: Math.max(height, 600) 
        }}
        className="relative will-change-transform"
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
          </defs>
          {edges.map(edge => (
            <DirectedEdge
              key={edge.id}
              startX={edge.startX}
              startY={edge.startY}
              endX={edge.endX}
              endY={edge.endY}
            />
          ))}
        </svg>
        
        <div className="absolute inset-0" style={{ zIndex: 10 }}>
          <AnimatePresence>
            {nodes.map(node => (
              <div key={node.id} className="node-element">
                <AVLNode
                  x={node.x}
                  y={node.y}
                  value={node.value}
                  state={getNodeState(node.id)}
                  onHover={(isHovering) => setHoveredNodeId(isHovering ? node.id : null)}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {hoveredNode && (
            <Tooltip key="tooltip" node={hoveredNode} x={hoveredNode.x} y={hoveredNode.y} />
          )}
          {imbalanceNode && (
            <WarningPopup 
              key="imbalance-popup" 
              message={imbalanceStep.message.split('.')[0]} 
              x={imbalanceNode.x} 
              y={imbalanceNode.y} 
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
