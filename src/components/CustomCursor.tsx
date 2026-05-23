import React, { useState, useEffect } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if device supports hover
    const checkTouch = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsTouchDevice(hasTouch);
    };
    checkTouch();

    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Dynamic hover bindings
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.cyber-btn') ||
        target.closest('.interactive-node') ||
        target.closest('.terminal-input') ||
        target.closest('.project-card-interactive');

      if (isInteractive) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible, isTouchDevice]);

  // Smooth trail lag interpolation
  useEffect(() => {
    if (isTouchDevice || !isVisible) return;

    let animationFrameId: number;

    const updateTrail = () => {
      setTrail((prev) => {
        // Linear Interpolation: prev + (target - prev) * speed
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        const speed = 0.15; // Smooth lag coefficient
        return {
          x: prev.x + dx * speed,
          y: prev.y + dy * speed
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);

    return () => cancelAnimationFrame(animationFrameId);
  }, [position, isVisible, isTouchDevice]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className={isHovered ? 'cursor-hover' : ''}>
      {/* Outer reactive crosshair circular ring */}
      <div 
        className="cursor-crosshair" 
        style={{ 
          left: `${trail.x}px`, 
          top: `${trail.y}px` 
        }}
      />
      {/* Inner pinpoint dot */}
      <div 
        className="cursor-dot" 
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px` 
        }}
      />
    </div>
  );
};
