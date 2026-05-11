import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Network, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { Background } from '../components/shared/Background';

export const VisualizerLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getModuleTitle = () => {
    // ... (rest of logic)
    if (location.pathname.includes('bst')) return 'Binary Search Tree';
    if (location.pathname.includes('avl')) return 'AVL Tree';
    if (location.pathname.includes('heap')) return 'Min/Max Heap';
    if (location.pathname.includes('linkedlist/singly')) return 'Singly Linked List';
    if (location.pathname.includes('linkedlist/doubly')) return 'Doubly Linked List';
    if (location.pathname.includes('linkedlist/circular')) return 'Circular Linked List';
    if (location.pathname.includes('linkedlist')) return 'Linked List Selection';
    if (location.pathname.includes('hashing/open')) return 'Open Hashing (Chaining)';
    if (location.pathname.includes('hashing/closed/linear')) return 'Linear Probing';
    if (location.pathname.includes('hashing/closed/quadratic')) return 'Quadratic Probing';
    if (location.pathname.includes('hashing/closed')) return 'Closed Hashing Selection';
    if (location.pathname.includes('hashing')) return 'Hashing Selection';
    return 'DSA Module';
  };

  return (
    <div className="flex flex-col w-full h-screen bg-brand-bg text-slate-100 font-sans overflow-hidden relative">
      <Background />

      <header className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-brand-bg/80 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => {
              if (location.pathname.match(/\/visualizer\/linkedlist\/(singly|doubly|circular)/)) {
                navigate('/visualizer/linkedlist');
              } else if (location.pathname.match(/\/visualizer\/hashing\/closed\/(linear|quadratic)/)) {
                navigate('/visualizer/hashing/closed');
              } else if (location.pathname.match(/\/visualizer\/hashing\/(open|closed)/)) {
                navigate('/visualizer/hashing');
              } else {
                navigate('/');
              }
            }}
            className="flex items-center justify-center p-2 rounded-lg bg-brand-surface/50 border border-white/5 text-slate-400 hover:text-white hover:bg-brand-surface transition-colors group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div className="flex items-center gap-2">
            <Network className="text-brand-cyan" size={24} />
            <h1 className="text-xl font-bold bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple bg-clip-text text-transparent">
              {getModuleTitle()}
            </h1>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full h-full p-4 lg:p-6 overflow-hidden">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
    </div>
  );
};
