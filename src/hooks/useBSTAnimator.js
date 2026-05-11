import { useState, useCallback, useEffect } from 'react';
import { BST } from '../algorithms/BST';

export const useBSTAnimator = () => {
  const [bst] = useState(() => new BST());
  const [root, setRoot] = useState(null);
  
  const [steps, setSteps] = useState([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(800);
  
  const [stats, setStats] = useState({ nodes: 0, height: 0, operation: 'Idle' });

  const calculateStats = (node) => {
    if (!node) return { height: 0, nodes: 0 };
    const left = calculateStats(node.left);
    const right = calculateStats(node.right);
    return {
      height: Math.max(left.height, right.height) + 1,
      nodes: left.nodes + right.nodes + 1
    };
  };

  const executeOperation = useCallback((operation, value) => {
    setIsPlaying(false);
    setSteps([]);
    setCurrentStepIdx(0);

    let result;
    setStats(prev => ({ ...prev, operation: `${operation.toUpperCase()} ${value !== undefined ? value : ''}`.trim() }));

    if (operation === 'insert') result = bst.insert(value);
    else if (operation === 'remove') result = bst.remove(value);
    else if (operation === 'search') result = bst.search(value);
    else if (operation === 'inorder') result = bst.inorder();
    else if (operation === 'preorder') result = bst.preorder();
    else if (operation === 'postorder') result = bst.postorder();
    else if (operation === 'levelOrder') result = bst.levelOrder();
    
    if (result && result.root !== undefined) {
      setRoot(result.root);
      const newStats = calculateStats(result.root);
      setStats(prev => ({ ...prev, height: newStats.height, nodes: newStats.nodes }));
    }
    
    if (result && result.steps && result.steps.length > 0) {
       setSteps(result.steps);
       setIsPlaying(true);
    }
  }, [bst]);

  const reset = useCallback(() => {
    bst.root = null;
    setRoot(null);
    setSteps([]);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setStats({ nodes: 0, height: 0, operation: 'Idle' });
  }, [bst]);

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
          return prev + 1;
        });
      }, speedMs);
    }
    return () => clearInterval(interval);
  }, [isPlaying, steps, speedMs]);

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
