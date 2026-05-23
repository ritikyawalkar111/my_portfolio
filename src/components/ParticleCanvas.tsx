import React, { useRef, useEffect } from 'react';

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Particle class for 3D sphere
    interface Point3D {
      x: number;
      y: number;
      z: number;
      projX?: number;
      projY?: number;
      projSize?: number;
      projAlpha?: number;
      color: string;
    }

    const points: Point3D[] = [];
    const particleCount = 180;
    const sphereRadius = Math.min(width, height) * 0.22;
    
    // Tech Icons to float around (rendered as tiny glowing glyphs)
    const techGlyphs = ['AI', 'IoT', 'CI/CD', 'WEB', 'CLOUD', 'DATA', 'React', 'Node', 'Java', 'Python', 'C++'];
    interface FloatGlyph {
      text: string;
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
    }
    const glyphs: FloatGlyph[] = [];
    techGlyphs.forEach((txt) => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = sphereRadius * (1.2 + Math.random() * 0.4);
      glyphs.push({
        text: txt,
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: (Math.random() - 0.5) * 0.2
      });
    });

    // Populate standard sphere particles
    for (let i = 0; i < particleCount; i++) {
      // Uniform distribution on sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      const x = sphereRadius * Math.sin(phi) * Math.cos(theta);
      const y = sphereRadius * Math.sin(phi) * Math.sin(theta);
      const z = sphereRadius * Math.cos(phi);

      const color = Math.random() > 0.6 
        ? 'rgba(0, 240, 255, ' // Cyan
        : Math.random() > 0.5 
          ? 'rgba(188, 0, 221, ' // Purple
          : 'rgba(255, 0, 127, '; // Pink

      points.push({ x, y, z, color });
    }

    // Mouse positions
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left - width / 2;
      mouse.targetY = e.clientY - rect.top - height / 2;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // 3D Rotations angles
    let angleX = 0.003;
    let angleY = 0.005;
    
    // Ring parameters
    let ringAngle = 0;

    // Resize Handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const fov = 350; // Camera distance

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Dampen mouse movements
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // Adjust rotation angles based on mouse drag/hover
      const dynamicAngleX = angleX + (mouse.active ? mouse.y * 0.00002 : 0);
      const dynamicAngleY = angleY + (mouse.active ? mouse.x * 0.00002 : 0);

      const cosX = Math.cos(dynamicAngleX);
      const sinX = Math.sin(dynamicAngleX);
      const cosY = Math.cos(dynamicAngleY);
      const sinY = Math.sin(dynamicAngleY);

      const centerX = width / 2;
      const centerY = height / 2;

      // Rotate and Project Sphere points
      points.forEach((pt) => {
        // Rotate Y
        let x1 = pt.x * cosY - pt.z * sinY;
        let z1 = pt.z * cosY + pt.x * sinY;

        // Rotate X
        let y2 = pt.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + pt.y * sinX;

        pt.x = x1;
        pt.y = y2;
        pt.z = z2;

        // Interactive mouse gravity effect on nodes
        if (mouse.active) {
          const dx = pt.x - mouse.x;
          const dy = pt.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const force = (150 - dist) * 0.02;
            pt.x += (dx / dist) * force;
            pt.y += (dy / dist) * force;
          }
        }

        // Perspective Projection
        const scale = fov / (fov + pt.z);
        pt.projX = pt.x * scale + centerX;
        pt.projY = pt.y * scale + centerY;
        pt.projSize = Math.max(0.5, scale * 3.5);
        // Fade particles at the back
        pt.projAlpha = Math.max(0.1, (fov - pt.z) / (fov * 2));
      });

      // Sort points by Z index for painters algorithm
      points.sort((a, b) => b.z - a.z);

      // Draw floating grid background network lines inside the sphere
      ctx.lineWidth = 0.5;
      for (let i = 0; i < points.length; i++) {
        const ptA = points[i];
        if (ptA.z > 80) continue; // Skip lines for background elements to keep drawing clean
        
        let connections = 0;
        for (let j = i + 1; j < points.length; j++) {
          if (connections > 2) break; // Limit density to maintain sci-fi clarity

          const ptB = points[j];
          const dx = ptA.x - ptB.x;
          const dy = ptA.y - ptB.y;
          const dz = ptA.z - ptB.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Draw connection if close
          if (dist < sphereRadius * 0.38) {
            ctx.beginPath();
            ctx.moveTo(ptA.projX!, ptA.projY!);
            ctx.lineTo(ptB.projX!, ptB.projY!);
            
            const avgAlpha = (ptA.projAlpha! + ptB.projAlpha!) / 2 * 0.15;
            ctx.strokeStyle = `rgba(0, 240, 255, ${avgAlpha})`;
            ctx.stroke();
            connections++;
          }
        }
      }

      // Render Projected particles
      points.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.projX!, pt.projY!, pt.projSize!, 0, Math.PI * 2);
        ctx.fillStyle = pt.color + pt.projAlpha! + ')';
        ctx.shadowColor = pt.color.substring(0, pt.color.lastIndexOf(',') + 1) + ' 1)';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow
      });

      // Render Floating Tech Stack Glyphs
      glyphs.forEach((gl) => {
        // Apply velocity & circular path drift
        gl.x += gl.vx;
        gl.y += gl.vy;
        gl.z += gl.vz;

        // Keep inside float bounds
        const d = Math.sqrt(gl.x * gl.x + gl.y * gl.y + gl.z * gl.z);
        if (d > sphereRadius * 1.8) {
          gl.x *= 0.98;
          gl.y *= 0.98;
          gl.z *= 0.98;
          gl.vx *= -1;
          gl.vy *= -1;
          gl.vz *= -1;
        }

        // Apply same 3D Rotations
        let x1 = gl.x * cosY - gl.z * sinY;
        let z1 = gl.z * cosY + gl.x * sinY;
        let y2 = gl.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + gl.y * sinX;

        gl.x = x1;
        gl.y = y2;
        gl.z = z2;

        const scale = fov / (fov + gl.z);
        const projX = gl.x * scale + centerX;
        const projY = gl.y * scale + centerY;
        const alpha = Math.max(0.12, (fov - gl.z) / (fov * 2)) * 0.7;

        ctx.font = `bold ${Math.max(9, Math.floor(scale * 12))}px var(--font-display)`;
        ctx.fillStyle = `rgba(0, 240, 255, ${alpha})`;
        ctx.textAlign = 'center';
        ctx.fillText(gl.text, projX, projY);

        // Subtle crosshair visual markers around glyphs
        ctx.strokeStyle = `rgba(255, 0, 127, ${alpha * 0.4})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(projX, projY, Math.max(12, scale * 18), 0, Math.PI * 0.25);
        ctx.stroke();
      });

      // Render Rotating Tactical HUD Rings
      ringAngle += 0.005;
      
      const drawHologramRing = (rx: number, ry: number, rotAngle: number, stroke: string, ticks: boolean) => {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotAngle);
        
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.setLineDash(ticks ? [12, 18] : [2, 6]);
        ctx.stroke();

        if (ticks) {
          // Inner solid bounding ring
          ctx.beginPath();
          ctx.ellipse(0, 0, rx - 10, ry - 5, 0, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
          ctx.lineWidth = 0.5;
          ctx.setLineDash([]);
          ctx.stroke();
        }

        ctx.restore();
      };

      // Ring 1: Glowing Cyan Outer Ring (tilted on angle)
      drawHologramRing(sphereRadius * 1.5, sphereRadius * 0.5, ringAngle, 'rgba(0, 240, 255, 0.25)', true);
      // Ring 2: Purple Inner Ring rotating counter-clockwise
      drawHologramRing(sphereRadius * 1.25, sphereRadius * 0.4, -ringAngle * 1.4, 'rgba(188, 0, 221, 0.2)', false);

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'auto'
      }}
    />
  );
};
