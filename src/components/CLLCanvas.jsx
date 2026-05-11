import React, { useMemo, useRef, useEffect, useCallback } from 'react';
import { useEventListener } from '../hooks/useEventListener';
import { Node } from './Node';
import { DirectedEdge } from './DirectedEdge';
import { CircularEdge } from './CircularEdge';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export const CLLCanvas = ({ head, currentStep }) => {
  const { nodes, edges, width, height } = useMemo(() => {
    const nodesLayout = [];
    const edgesLayout = [];
    
    let current = head;
    let x = 100;
    const y = 250;
    const spacing = 140;

    let highlightedNodeX = 100;
    
    let firstNodeX = 100;
    const firstNodeY = 250;
    
    const visited = new Set();
    let tailNode = null;

    while (current && !visited.has(current.id)) {
      if (currentStep && currentStep.nodeId === current.id) {
         highlightedNodeX = x;
      }
      
      nodesLayout.push({
        id: current.id,
        value: current.value,
        x,
        y
      });
      
      visited.add(current.id);
      
      if (current.next) {
        if (!visited.has(current.next.id)) {
          edgesLayout.push({
            type: 'normal',
            id: `edge-${current.id}-${current.next.id}`,
            startX: x,
            startY: y,
            endX: x + spacing,
            endY: y
          });
        } else {
          tailNode = { x, y };
        }
      }
      
      x += spacing;
      current = current.next;
    }
    
    if (tailNode && nodesLayout.length > 1) {
      edgesLayout.push({
        type: 'circular',
        id: `edge-circular`,
        startX: tailNode.x,
        startY: tailNode.y,
        endX: firstNodeX,
        endY: firstNodeY
      });
    }

    if (currentStep && currentStep.floatingNode) {
       nodesLayout.push({
         id: currentStep.floatingNode.id,
         value: currentStep.floatingNode.value,
         x: highlightedNodeX,
         y: 370,
         isFloating: true
       });
       
       edgesLayout.push({
         type: 'normal',
         id: `edge-floating-${currentStep.floatingNode.id}`,
         startX: highlightedNodeX,
         startY: 370,
         endX: highlightedNodeX,
         endY: y,
         isDashed: true
       });
    }

    return {
      nodes: nodesLayout,
      edges: edgesLayout,
      width: Math.max(x + 100, 1000),
      height: 500
    };
  }, [head, currentStep]);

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
      const contentHeight = Math.max(height, 500);
      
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
      newScale = Math.max(0.2, Math.min(newScale, 3.5));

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

  useEffect(() => {
    return () => {
      isDragging.current = false;
    };
  }, []);

  const getNodeState = (nodeId, isFloating) => {
    if (isFloating) return 'inserted';
    if (!currentStep) return 'default';
    if (currentStep.nodeId === nodeId) {
      switch (currentStep.action) {
        case 'COMPARE': return 'comparing';
        case 'FOUND': return 'found';
        case 'CREATE': return 'comparing';
        case 'INSERT_HEAD': return 'inserted';
        case 'LINK': return 'visit';
        case 'DELETE': return 'error';
        case 'TRAVERSE': return 'visit';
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
          width: Math.max(width, 1000), 
          height: Math.max(height, 500) 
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
            <marker
              id="arrowhead-circular"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
          </defs>
          {edges.map(edge => {
            if (edge.type === 'circular') {
              return (
                <CircularEdge
                  key={edge.id}
                  startX={edge.startX}
                  startY={edge.startY}
                  endX={edge.endX}
                  endY={edge.endY}
                />
              );
            }
            return (
              <DirectedEdge
                key={edge.id}
                startX={edge.startX}
                startY={edge.startY}
                endX={edge.endX}
                endY={edge.endY}
                isDashed={edge.isDashed}
              />
            );
          })}
        </svg>
        
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
          <AnimatePresence>
            {nodes.map(node => (
              <Node
                key={node.id}
                x={node.x}
                y={node.y}
                value={node.value}
                state={getNodeState(node.id, node.isFloating)}
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
