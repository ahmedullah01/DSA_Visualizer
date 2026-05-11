import { useState, useRef, useCallback, useEffect } from 'react';
import { ClosedHashing } from '../algorithms/ClosedHashing';

export const useClosedHashingAnimator = (type = 'linear', size = 10) => {
  const hashingRef = useRef(null);
  if (!hashingRef.current || hashingRef.current.table.length !== size || hashingRef.current.type !== type) {
    hashingRef.current = new ClosedHashing(size, type);
  }
  const hashing = hashingRef.current;

  const [table, setTable] = useState(() => hashing.getSnapshot());
  const [currentStep, setCurrentStep] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(800);
  const [steps, setSteps] = useState([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);

  const [stats, setStats] = useState({
    tableSize: size,
    totalElements: 0,
    loadFactor: '0.00',
    totalCollisions: 0,
    totalOperations: 0
  });

  const stepsRef = useRef([]);
  const currentStepIdxRef = useRef(0);
  const isPlayingRef = useRef(false);
  const speedRef = useRef(speedMs);
  const timeoutRef = useRef(null);

  // Reset when size or type changes
  useEffect(() => {
    clearTimeout(timeoutRef.current);
    hashingRef.current = new ClosedHashing(size, type);
    setTable(hashingRef.current.getSnapshot());
    setCurrentStep(null);
    isPlayingRef.current = false;
    setIsPlaying(false);
    setSteps([]);
    setCurrentStepIdx(0);
    stepsRef.current = [];
    currentStepIdxRef.current = 0;
    setStats({
      tableSize: size,
      totalElements: 0,
      loadFactor: '0.00',
      totalCollisions: 0,
      totalOperations: 0
    });
  }, [size, type]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speedMs;
  }, [speedMs]);

  const updateStats = useCallback(() => {
    let elements = 0;
    const currentTable = hashingRef.current.getSnapshot();
    currentTable.forEach(slot => {
      if (slot !== null && slot !== 'DELETED') elements += 1;
    });
    setStats(prev => ({
      ...prev,
      totalElements: elements,
      loadFactor: (elements / size).toFixed(2),
      totalOperations: prev.totalOperations + 1
    }));
  }, [size]);

  const recordCollision = useCallback(() => {
    setStats(prev => ({ ...prev, totalCollisions: prev.totalCollisions + 1 }));
  }, []);

  const playSteps = useCallback(() => {
    if (!isPlayingRef.current || currentStepIdxRef.current >= stepsRef.current.length) {
      if (currentStepIdxRef.current >= stepsRef.current.length) {
        isPlayingRef.current = false;
        setIsPlaying(false);
        updateStats();
      }
      return;
    }

    const step = stepsRef.current[currentStepIdxRef.current];
    setTable(step.table);
    setCurrentStep(step);

    if (step.action === 'COLLISION_DETECTED') recordCollision();

    currentStepIdxRef.current += 1;
    setCurrentStepIdx(currentStepIdxRef.current);

    timeoutRef.current = setTimeout(playSteps, speedRef.current);
  }, [updateStats, recordCollision]);

  useEffect(() => {
    if (isPlaying) {
      playSteps();
    } else {
      clearTimeout(timeoutRef.current);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [isPlaying, playSteps]);

  const executeOperation = (operation, value) => {
    clearTimeout(timeoutRef.current);
    isPlayingRef.current = false;
    setIsPlaying(false);

    let newSteps = [];
    const h = hashingRef.current;
    if (operation === 'insert') newSteps = h.insert(value);
    else if (operation === 'search') newSteps = h.search(value);
    else if (operation === 'delete') newSteps = h.delete(value);

    stepsRef.current = newSteps;
    currentStepIdxRef.current = 0;
    setSteps(newSteps);
    setCurrentStepIdx(0);
    isPlayingRef.current = true;
    setIsPlaying(true);
  };

  const reset = () => {
    clearTimeout(timeoutRef.current);
    isPlayingRef.current = false;
    setIsPlaying(false);
    hashingRef.current = new ClosedHashing(size, type);
    setTable(hashingRef.current.getSnapshot());
    setCurrentStep(null);
    stepsRef.current = [];
    currentStepIdxRef.current = 0;
    setSteps([]);
    setCurrentStepIdx(0);
    setStats({
      tableSize: size,
      totalElements: 0,
      loadFactor: '0.00',
      totalCollisions: 0,
      totalOperations: 0
    });
  };

  return {
    table,
    currentStep,
    isPlaying,
    setIsPlaying,
    speedMs,
    setSpeedMs,
    stats,
    executeOperation,
    reset,
    steps,
    currentStepIdx
  };
};

