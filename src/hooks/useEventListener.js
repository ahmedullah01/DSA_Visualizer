import { useEffect, useRef } from 'react';

/**
 * useEventListener
 * 
 * A robust hook for managing event listeners with automatic cleanup.
 * Prevents memory leaks and duplicate listener registration during 
 * React StrictMode double-mounts.
 * 
 * @param {string} eventName - Name of the event to listen for
 * @param {Function} handler - Event handler function
 * @param {HTMLElement|Window|Document} element - Target element (default: window)
 * @param {Object} options - AddEventListener options (e.g., passive, capture)
 */
export const useEventListener = (eventName, handler, element = window, options = {}) => {
  // Create a ref that stores handler
  const savedHandler = useRef();

  // Update ref.current value if handler changes.
  // This allows the effect below to always get latest handler without needing to re-run.
  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    // Define the listening target
    const targetElement = element?.current || element;
    
    if (!(targetElement && targetElement.addEventListener)) {
      return;
    }

    // Create event listener that calls handler function stored in ref
    const eventListener = (event) => {
      if (savedHandler.current) {
        savedHandler.current(event);
      }
    };

    targetElement.addEventListener(eventName, eventListener, options);

    // Remove event listener on cleanup
    return () => {
      targetElement.removeEventListener(eventName, eventListener, options);
    };
  }, [eventName, element, options]); // Re-run if eventName, element or options change
};
