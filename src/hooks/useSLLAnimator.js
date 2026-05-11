import { useState, useCallback, useEffect } from 'react';
import { SinglyLinkedList } from '../algorithms/SinglyLinkedList';

export const useSLLAnimator = () => {
  const [sll] = useState(() => new SinglyLinkedList());
  const [head, setHead] = useState(null);
  
  const [steps, setSteps] = useState([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(800);
  
  const [stats, setStats] = useState({ nodes: 0, length: 0, headValue: null, tailValue: null, operation: 'Idle' });

  const calculateStats = (node) => {
    let count = 0;
    let curr = node;
    let headVal = node ? node.value : null;
    let tailVal = null;
    while(curr) {
      count++;
      tailVal = curr.value;
      curr = curr.next;
    }
    return { nodes: count, headValue: headVal, tailValue: tailVal };
  };

  const executeOperation = useCallback((operation, value, index) => {
    setIsPlaying(false);
    setSteps([]);
    setCurrentStepIdx(0);

    let result;
    setStats(prev => ({ 
      ...prev, 
      operation: `${operation.toUpperCase()} ${value !== undefined ? value : ''} ${index !== undefined ? `at [${index}]` : ''}`.trim() 
    }));

    if (operation === 'insertHead') result = sll.insertHead(value);
    else if (operation === 'insertTail') result = sll.insertTail(value);
    else if (operation === 'insertAt') result = sll.insertAt(index, value);
    else if (operation === 'delete') result = sll.delete(value);
    else if (operation === 'search') result = sll.search(value);
    
    if (result && result.steps && result.steps.length > 0) {
       setSteps(result.steps);
       
       // Sync visual state to the first frame of animation immediately
       const firstStep = result.steps[0];
       if (firstStep.listState !== undefined) {
         setHead(firstStep.listState);
         const newStats = calculateStats(firstStep.listState);
         setStats(prev => ({ ...prev, nodes: newStats.nodes, length: newStats.nodes, headValue: newStats.headValue, tailValue: newStats.tailValue }));
       }
       setIsPlaying(true);
    }
  }, [sll]);

  const reset = useCallback(() => {
    sll.head = null;
    setHead(null);
    setSteps([]);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setStats({ nodes: 0, length: 0, headValue: null, tailValue: null, operation: 'Idle' });
  }, [sll]);

  // Consumer for playing animations
  useEffect(() => {
    let interval;
    if (isPlaying && steps.length > 0) {
      interval = setInterval(() => {
        setCurrentStepIdx(prev => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          
          const nextStepIdx = prev + 1;
          const nextStep = steps[nextStepIdx];
          
          if (nextStep.listState !== undefined) {
            setHead(nextStep.listState);
            const newStats = calculateStats(nextStep.listState);
            setStats(s => ({ ...s, nodes: newStats.nodes, length: newStats.nodes, headValue: newStats.headValue, tailValue: newStats.tailValue }));
          }
          
          return nextStepIdx;
        });
      }, speedMs);
    }
    return () => clearInterval(interval);
  }, [isPlaying, steps, speedMs]);

  const currentStep = steps[currentStepIdx] || null;

  return {
    head,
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
