import { useState, useCallback, useEffect, useRef } from 'react';
import { Heap } from '../algorithms/Heap';

export const useHeapAnimator = (type = 'min') => {
  const [heapInstance] = useState(() => new Heap(type));
  const [heapArray, setHeapArray] = useState([]);
  
  const [steps, setSteps] = useState([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(800);
  
  const [stats, setStats] = useState({ 
    nodes: 0, 
    height: 0, 
    swaps: 0, 
    rootValue: 'None', 
    operation: 'Idle',
    property: 'Satisfied'
  });

  // Keep refs for sync access in intervals
  const stepsRef = useRef([]);
  const idxRef = useRef(0);
  const arrayRef = useRef([]);

  useEffect(() => {
    stepsRef.current = steps;
    idxRef.current = currentStepIdx;
  }, [steps, currentStepIdx]);

  const updateStats = useCallback((arr, opName) => {
    const nodes = arr.length;
    const height = nodes > 0 ? Math.floor(Math.log2(nodes)) + 1 : 0;
    const rootValue = nodes > 0 ? arr[0].value : 'None';
    
    setStats(prev => ({
      ...prev,
      nodes,
      height,
      rootValue,
      operation: opName || prev.operation
    }));
  }, []);

  const executeOperation = useCallback((operation, value) => {
    setIsPlaying(false);
    setSteps([]);
    setCurrentStepIdx(0);

    let result;
    const opTitle = `${operation.toUpperCase()} ${value !== undefined ? value : ''}`.trim();

    if (operation === 'insert') {
      result = heapInstance.insert(Number(value));
    } else if (operation === 'extract') {
      result = heapInstance.extractRoot();
    } else if (operation === 'search') {
      result = heapInstance.search(Number(value));
    } else if (operation === 'build') {
      const randomValues = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100));
      result = heapInstance.buildHeap(randomValues);
    }

    if (result) {
      if (result.heap) {
        setHeapArray(result.heap);
        arrayRef.current = result.heap;
        updateStats(result.heap, opTitle);
      }
      if (result.steps) {
        setSteps(result.steps);
        stepsRef.current = result.steps;
        setIsPlaying(true);
      }
    }
  }, [heapInstance, updateStats]);

  const reset = useCallback(() => {
    heapInstance.heap = [];
    setHeapArray([]);
    setSteps([]);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setStats({ 
      nodes: 0, 
      height: 0, 
      swaps: 0, 
      rootValue: 'None', 
      operation: 'Idle',
      property: 'Satisfied'
    });
  }, [heapInstance]);

  useEffect(() => {
    let interval;
    if (isPlaying && steps.length > 0) {
      interval = setInterval(() => {
        setCurrentStepIdx(prev => {
          const next = prev + 1;
          if (next >= steps.length) {
            setIsPlaying(false);
            return prev;
          }
          
          // Track swaps for stats
          if (steps[next].action === 'SWAP') {
            setStats(s => ({ ...s, swaps: s.swaps + 1 }));
          }
          
          return next;
        });
      }, speedMs);
    }
    return () => clearInterval(interval);
  }, [isPlaying, steps, speedMs]);

  const currentStep = steps[currentStepIdx] || null;

  return {
    heapArray,
    steps,
    currentStepIdx,
    currentStep,
    isPlaying,
    setIsPlaying,
    speedMs,
    setSpeedMs,
    stats,
    executeOperation,
    reset,
    setCurrentStepIdx
  };
};
