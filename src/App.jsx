import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LandingPage } from './pages/LandingPage';
import { VisualizerLayout } from './pages/VisualizerLayout';
import { BSTVisualizer } from './pages/modules/BSTVisualizer';
import { ComingSoon } from './pages/modules/ComingSoon';
import { LinkedListSelection } from './pages/modules/LinkedListSelection';
import { SinglyLinkedListVisualizer } from './pages/modules/SinglyLinkedListVisualizer';
import { DoublyLinkedListVisualizer } from './pages/modules/DoublyLinkedListVisualizer';
import { CircularLinkedListVisualizer } from './pages/modules/CircularLinkedListVisualizer';
import { AVLVisualizer } from './pages/modules/AVLVisualizer';
import { HeapSelection } from './pages/modules/HeapSelection';
import { HeapVisualizer } from './pages/modules/HeapVisualizer';
import { HashingSelection } from './pages/modules/HashingSelection';
import { ClosedHashingSelection } from './pages/modules/ClosedHashingSelection';
import { OpenHashingVisualizer } from './pages/modules/OpenHashingVisualizer';
import { ClosedHashingVisualizer } from './pages/modules/ClosedHashingVisualizer';
import './index.css';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        
        <Route path="/visualizer" element={<VisualizerLayout />}>
          <Route path="bst" element={<BSTVisualizer />} />
          <Route path="avl" element={<AVLVisualizer />} />
          <Route path="heap">
            <Route index element={<HeapSelection />} />
            <Route path=":type" element={<HeapVisualizer />} />
          </Route>
          <Route path="linkedlist">
            <Route index element={<LinkedListSelection />} />
            <Route path="singly" element={<SinglyLinkedListVisualizer />} />
            <Route path="doubly" element={<DoublyLinkedListVisualizer />} />
            <Route path="circular" element={<CircularLinkedListVisualizer />} />
          </Route>
          <Route path="hashing">
            <Route index element={<HashingSelection />} />
            <Route path="open" element={<OpenHashingVisualizer />} />
            <Route path="closed">
              <Route index element={<ClosedHashingSelection />} />
              <Route path=":type" element={<ClosedHashingVisualizer />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
