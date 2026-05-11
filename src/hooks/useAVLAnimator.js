import { useState, useCallback, useEffect, useRef } from 'react';
import { AVLTree } from '../algorithms/AVLTree';

export const useAVLAnimator = () => {
  const [avl] = useState(() => new AVLTree());
  const [root, setRoot] = useState(null);
  
  const [steps, setSteps] = useState([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(800);
  
  const [stats, setStats] = useState({ 
    nodes: 0, 
    height: 0, 
    rootValue: 'None',
    operation: 'Idle',
    rotations: 0,
    lastRotation: 'None',
    balanceStatus: 'Balanced'
  });

  const calculateStats = (node) => {
    if (!node) return { height: 0, nodes: 0, rootValue: 'None' };
    
    const left = calculateStats(node.left);
    const right = calculateStats(node.right);
    
    return {
      height: Math.max(left.height, right.height) + 1,
      nodes: left.nodes + right.nodes + 1,
      rootValue: node.value
    };
  };

  const executeOperation = useCallback((operation, value) => {
    setIsPlaying(false);
    setSteps([]);
    setCurrentStepIdx(0);

    let result;
    setStats(prev => ({ ...prev, operation: `${operation.toUpperCase()} ${value !== undefined ? value : ''}`.trim() }));

    if (operation === 'insert') result = avl.insert(value);
    else if (operation === 'remove') result = avl.remove(value);
    else if (operation === 'search') result = avl.search(value);
    else if (operation === 'inorder') result = avl.inorder();
    else if (operation === 'preorder') result = avl.preorder();
    else if (operation === 'postorder') result = avl.postorder();
    else if (operation === 'levelOrder') result = avl.levelOrder();
    
    if (result && result.steps && result.steps.length > 0) {
       setSteps(result.steps);
       
       const firstStep = result.steps[0];
       if (firstStep.treeState !== undefined) {
         setRoot(firstStep.treeState);
         const newStats = calculateStats(firstStep.treeState);
         setStats(prev => ({ 
           ...prev, 
           height: newStats.height, 
           nodes: newStats.nodes,
           rootValue: newStats.rootValue,
           balanceStatus: 'Balanced'
         }));
       }
       
       setIsPlaying(true);
    }
  }, [avl]);

  const reset = useCallback(() => {
    avl.root = null;
    setRoot(null);
    setSteps([]);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setStats({ 
      nodes: 0, 
      height: 0, 
      rootValue: 'None',
      operation: 'Idle',
      rotations: 0,
      lastRotation: 'None',
      balanceStatus: 'Balanced'
    });
  }, [avl]);

  const stepsRef = useRef(steps);
  const currentIdxRef = useRef(currentStepIdx);
  const isPlayingRef = useRef(isPlaying);
  const speedMsRef = useRef(speedMs);

  useEffect(() => { stepsRef.current = steps; }, [steps]);
  useEffect(() => { currentIdxRef.current = currentStepIdx; }, [currentStepIdx]);
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { speedMsRef.current = speedMs; }, [speedMs]);

  useEffect(() => {
    if (!isPlaying) return;

    const tick = () => {
      if (currentIdxRef.current >= stepsRef.current.length - 1) {
        setIsPlaying(false);
        return;
      }

      const nextIdx = currentIdxRef.current + 1;
      const nextStep = stepsRef.current[nextIdx];
      
      setCurrentStepIdx(nextIdx);

      if (nextStep.treeState !== undefined) {
        setRoot(nextStep.treeState);
        const newStats = calculateStats(nextStep.treeState);
        
        setStats(prev => {
          let update = {
            height: newStats.height,
            nodes: newStats.nodes,
            rootValue: newStats.rootValue
          };

          if (nextStep.action.includes('ROTATE')) {
            update.rotations = prev.rotations + 1;
            update.lastRotation = nextStep.action.replace('ROTATE_', '');
          }

          if (nextStep.action === 'DETECT_IMBALANCE') {
            update.balanceStatus = 'Unbalanced';
          } else if (nextStep.action === 'REPOSITION_SUBTREE' || nextStep.action === 'COMPLETE') {
            update.balanceStatus = 'Balanced';
          }
          
          return { ...prev, ...update };
        });
      }
    };

    const intervalId = setInterval(tick, speedMs);
    return () => clearInterval(intervalId);
  }, [isPlaying, speedMs]); // Only restart if play state or speed changes

  const currentStep = steps[currentStepIdx] || null;

  return {
    root,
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
