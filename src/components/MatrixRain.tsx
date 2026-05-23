import React, { useRef, useEffect } from 'react';

interface MatrixRainProps {
  isActive: boolean;
}

export const MatrixRain: React.FC<MatrixRainProps> = ({ isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isActive) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Characters array
    const characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ🤖💻🔒🔥⚡🚀⚙️'.split('');
    const fontSize = 14;
    const columns = Math.floor(width / fontSize);

    // Array to track drop position along Y-axis for each column
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100; // Offset drop entries
    }

    const draw = () => {
      // Semi-transparent black background to leave tail effect
      ctx.fillStyle = 'rgba(6, 7, 19, 0.1)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00ff66'; // Glowing Neon Green matrix rain
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Render first character as white for glitch look
        if (Math.random() > 0.98) {
          ctx.fillStyle = '#fff';
        } else {
          ctx.fillStyle = 'rgba(0, 255, 102, 0.7)';
        }

        ctx.fillText(text, x, y);

        // Reset to top once it goes past bottom, adding randomized restart delays
        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <canvas 
      ref={canvasRef} 
      className="matrix-rain-bg"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1, // behind panels, in front of radial vignettes
        pointerEvents: 'none'
      }}
    />
  );
};
