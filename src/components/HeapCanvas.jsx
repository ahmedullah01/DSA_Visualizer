import React, { useMemo, useRef, useEffect, useCallback } from 'react';
import { useEventListener } from '../hooks/useEventListener';
import { Node } from './Node';
import { Edge } from './Edge';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

const calculateHeapLayout = (heapArray) => {
  if (!heapArray || heapArray.length === 0) return { nodes: [], edges: [], width: 0, height: 0 };

  const HORIZONTAL_SPACING = 80;
  const VERTICAL_SPACING = 110;
  const nodes = [];
  const edges = [];

  const n = heapArray.length;
  const height = Math.floor(Math.log2(n));
  
  // Calculate positions for a complete binary tree
  // We'll use a coordinate system where the root is at (0, 0)
  // and we'll center it later.
  
  const getPos = (index) => {
    const level = Math.floor(Math.log2(index + 1));
    const posInLevel = index - (Math.pow(2, level) - 1);
    const nodesInLevel = Math.pow(2, level);
    
    // Spread nodes in level based on total height to avoid overlap
    const levelWidth = Math.pow(2, height - level) * HORIZONTAL_SPACING;
    const x = (posInLevel - (nodesInLevel - 1) / 2) * levelWidth;
    const y = level * VERTICAL_SPACING;
    
    return { x, y };
  };

  for (let i = 0; i < n; i++) {
    const { x, y } = getPos(i);
    nodes.push({
      id: heapArray[i].id,
      value: heapArray[i].value,
      x,
      y
    });

    // Add edges to children
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n) {
      const leftPos = getPos(left);
      edges.push({
        id: `edge-${heapArray[i].id}-${heapArray[left].id}`,
        startX: x,
        startY: y,
        endX: leftPos.x,
        endY: leftPos.y
      });
    }

    if (right < n) {
      const rightPos = getPos(right);
      edges.push({
        id: `edge-${heapArray[i].id}-${heapArray[right].id}`,
        startX: x,
        startY: y,
        endX: rightPos.x,
        endY: rightPos.y
      });
    }
  }

  // Offset to make everything positive and add padding
  const minX = Math.min(...nodes.map(n => n.x), 0);
  const maxX = Math.max(...nodes.map(n => n.x), 0);
  const maxY = Math.max(...nodes.map(n => n.y), 0);

  const PADDING = 100;
  nodes.forEach(node => {
    node.x = node.x - minX + PADDING;
    node.y = node.y + PADDING;
  });

  edges.forEach(edge => {
    edge.startX = edge.startX - minX + PADDING;
    edge.startY = edge.startY + PADDING;
    edge.endX = edge.endX - minX + PADDING;
    edge.endY = edge.endY + PADDING;
  });

  return {
    nodes,
    edges,
    width: maxX - minX + PADDING * 2,
    height: maxY + PADDING * 2
  };
};

export const HeapCanvas = ({ heapArray, currentStep }) => {
  const { nodes, edges, width, height } = useMemo(() => calculateHeapLayout(heapArray), [heapArray]);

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
      const contentWidth = Math.max(width, 800);
      const contentHeight = Math.max(height, 500);
      const initialScale = Math.min(rect.width / contentWidth, rect.height / contentHeight, 1) * 0.85;
      scaleMV.set(initialScale);
      xMV.set((rect.width - contentWidth * initialScale) / 2);
      yMV.set((rect.height - contentHeight * initialScale) / 2);
    }
  }, [width, height]);

  const handleWheel = useCallback((e) => {
    const container = containerRef.current;
    if (!container) return;
    e.preventDefault();
    const zoomSensitivity = 0.002;
    const delta = -e.deltaY * zoomSensitivity;
    let newScale = scaleMV.get() * Math.exp(delta);
    newScale = Math.max(0.2, Math.min(newScale, 3));
    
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
  }, [xMV, yMV, scaleMV]);

  useEventListener('wheel', handleWheel, containerRef, { passive: false });

  const isDragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });

  const onPointerDown = useCallback((e) => {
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
  }, [xMV, yMV]);

  const onPointerUp = useCallback((e) => {
    isDragging.current = false;
    if (containerRef.current) containerRef.current.releasePointerCapture(e.pointerId);
  }, []);

  const getNodeState = (nodeId) => {
    if (!currentStep) return 'default';
    if (currentStep.nodeId === nodeId || currentStep.parentNodeId === nodeId || currentStep.childNodeId === nodeId || currentStep.targetNodeId === nodeId) {
      switch (currentStep.action) {
        case 'COMPARE': return 'comparing';
        case 'SWAP': return 'visit';
        case 'INSERT_NODE': return 'inserted';
        case 'FOUND': return 'found';
        case 'REMOVE_ROOT': return 'error';
        case 'REPOSITION': return 'inserted';
        default: return 'default';
      }
    }
    return 'default';
  };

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
          width: Math.max(width, 800), 
          height: Math.max(height, 500) 
        }}
        className="relative will-change-transform"
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          <AnimatePresence>
            {edges.map(edge => (
              <Edge
                key={edge.id}
                startX={edge.startX}
                startY={edge.startY}
                endX={edge.endX}
                endY={edge.endY}
              />
            ))}
          </AnimatePresence>
        </svg>
        
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
          <AnimatePresence>
            {nodes.map(node => (
              <Node
                key={node.id}
                x={node.x}
                y={node.y}
                value={node.value}
                state={getNodeState(node.id)}
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
