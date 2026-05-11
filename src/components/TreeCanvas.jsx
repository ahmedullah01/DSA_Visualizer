import React, { useMemo, useRef, useEffect, useCallback } from 'react';
import { useEventListener } from '../hooks/useEventListener';
import { calculateTreeLayout } from '../utils/treeLayout';
import { Node } from './Node';
import { Edge } from './Edge';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const TreeCanvas = ({ root, currentStep }) => {
  const { nodes, edges, width, height } = useMemo(() => {
    return calculateTreeLayout(root);
  }, [root]);

  const containerRef = useRef(null);

  // Core motion values for the target state
  const scaleMV = useMotionValue(1);
  const xMV = useMotionValue(0);
  const yMV = useMotionValue(0);

  // Physics springs for buttery smooth Figma-like interpolation
  const springConfig = { damping: 40, stiffness: 400, mass: 0.5 };
  const scale = useSpring(scaleMV, springConfig);
  const x = useSpring(xMV, springConfig);
  const y = useSpring(yMV, springConfig);

  // Initial centering
  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const contentWidth = Math.max(width, 1000);
      const contentHeight = Math.max(height, 800);
      
      const initialScale = Math.min(rect.width / contentWidth, rect.height / contentHeight, 1) * 0.9;
      
      scaleMV.set(initialScale);
      xMV.set((rect.width - contentWidth * initialScale) / 2);
      yMV.set((rect.height - contentHeight * initialScale) / 2);
    }
  }, [width, height]);

  // Handle native wheel for continuous zoom
  const handleWheel = useCallback((e) => {
    const container = containerRef.current;
    if (!container) return;

    e.preventDefault(); // Prevent default browser scroll

    // If shift is pressed, do panning. Otherwise, continuous zoom.
    if (e.shiftKey) {
      xMV.set(xMV.get() - e.deltaX);
      yMV.set(yMV.get() - e.deltaY);
    } else {
      // Continuous, unstepped zoom calculation based on raw wheel delta
      const zoomSensitivity = 0.003;
      const delta = -e.deltaY * zoomSensitivity;
      
      let newScale = scaleMV.get() * Math.exp(delta);
      
      // Clamp scale gracefully
      newScale = Math.max(0.2, Math.min(newScale, 3.5));

      // Get cursor position relative to the container
      const rect = container.getBoundingClientRect();
      const cursorX = e.clientX - rect.left;
      const cursorY = e.clientY - rect.top;

      const currentX = xMV.get();
      const currentY = yMV.get();
      const currentScale = scaleMV.get();

      // Mathematical offset calculation to keep the exact pixel under the cursor stable during scale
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
    isDragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    if (containerRef.current) {
      containerRef.current.setPointerCapture(e.pointerId);
    }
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
    if (containerRef.current) {
      containerRef.current.releasePointerCapture(e.pointerId);
    }
  }, []);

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
        case 'INSERT': return 'inserted';
        case 'VISIT': return 'visit';
        case 'DELETE': return 'error';
        case 'ERROR': return 'error';
        case 'REPLACE': return 'visit';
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
          x, 
          y, 
          scale, 
          originX: 0, 
          originY: 0,
          width: Math.max(width, 1000), 
          height: Math.max(height, 800) 
        }}
        className="relative will-change-transform"
      >
        {/* Edges rendered as SVG layer below nodes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          {edges.map(edge => (
            <Edge
              key={edge.id}
              startX={edge.startX}
              startY={edge.startY}
              endX={edge.endX}
              endY={edge.endY}
            />
          ))}
        </svg>
        
        {/* Nodes rendered as HTML elements on top */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
          {nodes.map(node => (
            <Node
              key={node.id}
              x={node.x}
              y={node.y}
              value={node.value}
              state={getNodeState(node.id)}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
