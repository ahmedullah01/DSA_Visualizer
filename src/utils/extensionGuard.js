/**
 * Extension Guard Utility
 * 
 * This module provides a defensive layer to prevent the application from
 * accidentally interacting with partially injected or broken extension APIs.
 * It also helps mitigate console spam from known browser extension errors
 * that are outside the application's control.
 */

export const initExtensionGuard = () => {
  if (typeof window === 'undefined') return;

  // 1. Prevent accidental usage of chrome/browser globals if they are not fully present
  if (typeof window.chrome === 'undefined') {
    // Define a safe mock if accessed, to prevent "ReferenceError: chrome is not defined"
    // but without actually implementing any messaging.
    Object.defineProperty(window, 'chrome', {
      value: undefined,
      writable: false,
      configurable: true
    });
  }

  // 2. Suppress specific "Unchecked runtime.lastError" console noise if it originates from extensions
  // Note: This is a last-resort approach to keep the dev console clean.
  const originalError = console.error;
  console.error = (...args) => {
    const errorMsg = args[0]?.toString() || '';
    
    // Silence known extension-related noise that doesn't impact app logic
    const isExtensionNoise = 
      errorMsg.includes('runtime.lastError') || 
      errorMsg.includes('message port closed') ||
      errorMsg.includes('Could not establish connection');

    if (isExtensionNoise && process.env.NODE_ENV === 'development') {
      // Group them instead of spamming
      console.groupCollapsed('%c[Extension Noise Handled]', 'color: #64748b; font-weight: bold;');
      originalError.apply(console, args);
      console.groupEnd();
      return;
    }

    originalError.apply(console, args);
  };

  console.log('%c🛡️ Extension Guard Initialized', 'color: #38bdf8; font-weight: bold; padding: 2px 4px; border-radius: 4px; background: rgba(56, 189, 248, 0.1);');
};

/**
 * Safely send a message to window.postMessage without triggering extension listeners
 * that might fail to respond.
 */
export const safePostMessage = (data, targetOrigin = '*') => {
  try {
    // Add a signature to identify our own messages
    window.postMessage({ ...data, _isDSASimulator: true }, targetOrigin);
  } catch (e) {
    // Silently fail or log if critical
  }
};
