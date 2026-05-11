import { useRef, useCallback } from 'react';
import { useEventListener } from '../hooks/useEventListener';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  const moveCursor = useCallback((e) => {
    if (cursorRef.current && dotRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    }
  }, []);

  const handleHover = useCallback(() => {
    if (cursorRef.current) {
      cursorRef.current.style.width = '50px';
      cursorRef.current.style.height = '50px';
      cursorRef.current.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
    }
  }, []);

  const handleHoverOut = useCallback(() => {
    if (cursorRef.current) {
      cursorRef.current.style.width = '30px';
      cursorRef.current.style.height = '30px';
      cursorRef.current.style.backgroundColor = 'transparent';
    }
  }, []);

  const handleMouseOver = useCallback((e) => {
    if (e.target.closest('a, button, .interactive')) {
      handleHover();
    }
  }, [handleHover]);
  
  const handleMouseOut = useCallback((e) => {
    if (e.target.closest('a, button, .interactive')) {
      handleHoverOut();
    }
  }, [handleHoverOut]);

  // Register listeners using the custom hook
  useEventListener('mousemove', moveCursor);
  useEventListener('mouseover', handleMouseOver, document);
  useEventListener('mouseout', handleMouseOut, document);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden md:block"></div>
      <div ref={dotRef} className="custom-cursor-dot hidden md:block"></div>
    </>
  );
}
