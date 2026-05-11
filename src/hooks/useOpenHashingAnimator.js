import { useState, useRef, useCallback, useEffect } from 'react';
import { OpenHashing } from '../algorithms/OpenHashing';

export const useOpenHashingAnimator = (size = 7) => {
  // Reinitialize hashing instance whenever size changes
  const hashingRef = useRef(null);
  if (!hashingRef.current || hashingRef.current.table.length !== size) {
    hashingRef.current = new OpenHashing(size);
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

  // Reset when size changes
  useEffect(() => {
    clearTimeout(timeoutRef.current);
    hashingRef.current = new OpenHashing(size);
    setTable(hashingRef.current.getSnapshot());
    setCurrentStep(null);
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
  }, [size]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speedMs;
  }, [speedMs]);

  const updateStats = useCallback(() => {
    let elements = 0;
    const currentTable = hashingRef.current.getSnapshot();
    currentTable.forEach(chain => { elements += chain.length; });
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
    setCurrentStepIdx(currentStepIdxRef.current); // reactive update for feed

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
    setSteps(newSteps);       // reactive: feed shows all steps immediately
    setCurrentStepIdx(0);
    isPlayingRef.current = true;
    setIsPlaying(true);
  };

  const reset = () => {
    clearTimeout(timeoutRef.current);
    isPlayingRef.current = false;
    setIsPlaying(false);
    hashingRef.current = new OpenHashing(size);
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

