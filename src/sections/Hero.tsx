import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { TextScramble } from '../utils/textScramble';
import { audioSynth } from '../utils/audioSynth';
import { Terminal, Eye, FileText } from 'lucide-react';

interface HeroProps {
  onOpenTerminal: () => void;
  onOpenGame: () => void;
}

const ROLES = [
  'FULL STACK DEVELOPER',
  'IoT INNOVATOR',
  'AI/ML EXPLORER',
  'CLOUD-NATIVE BUILDER',
  'GAME & METAVERSE ENTHUSIAST'
];

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal, onOpenGame }) => {
  const scrambleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!scrambleRef.current) return;
    
    const scraper = new TextScramble(scrambleRef.current);
    let counter = 0;

    const nextRole = () => {
      scraper.setText(ROLES[counter]).then(() => {
        setTimeout(nextRole, 2500);
      });
      counter = (counter + 1) % ROLES.length;
    };

    nextRole();
  }, []);

  const handleScrollTo = (id: string) => {
    audioSynth.playClick();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'var(--header-height)',
        overflow: 'hidden'
      }}
    >
      {/* 3D Hologram Particle Canvas */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          pointerEvents: 'auto',
          zIndex: 1
        }}
      >
        <ParticleCanvas />
      </div>

      <div className="container" style={{ width: '100%', zIndex: 10 }}>
        <div style={{ maxWidth: '650px' }}>
          {/* HUD Tag */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hud-badge"
            style={{ marginBottom: '16px' }}
          >
            TACTICAL HUD: ONLINE
          </motion.div>

          {/* Salutation */}
          <motion.h4 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '18px',
              color: 'hsl(var(--neon-cyan))',
              letterSpacing: '3px',
              marginBottom: '10px',
              textShadow: 'var(--glow-cyan)'
            }}
          >
            SYSTEMS ONLINE // INTRODUCING
          </motion.h4>

          {/* Name */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: '1.1',
              marginBottom: '16px',
              fontWeight: 900
            }}
          >
            RITIK <span className="text-cyber-neon">YAWALKAR</span>
          </motion.h1>

          {/* Glitch Typing Text */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(1rem, 2.5vw, 1.6rem)',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              color: 'hsl(var(--neon-yellow))',
              textShadow: '0 0 8px rgba(252, 238, 10, 0.4)',
              marginBottom: '24px'
            }}
          >
            &gt; <span ref={scrambleRef} style={{ marginLeft: '10px' }}>INITIALIZING PROTOCOLS...</span>
          </motion.div>

          {/* Paragraph */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'hsl(var(--text-secondary))',
              fontSize: '16px',
              lineHeight: '1.6',
              marginBottom: '40px',
              maxWidth: '550px'
            }}
          >
            Building futuristic digital experiences with AI, IoT, cloud-native systems, and immersive technologies. Connecting complex physical sensing hardware directly to real-time microservice cloud frameworks.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            {/* Explore Projects Button */}
            <button 
              onClick={() => handleScrollTo('projects')}
              className="cyber-btn cyber-btn-cyan"
              style={{ cursor: 'none' }}
            >
              <Eye size={16} style={{ marginRight: '8px' }} />
              EXPLORE PROJECTS
            </button>

            {/* Decipher Resume (Hacker style) */}
            <button 
              onClick={onOpenGame}
              className="cyber-btn"
              style={{ cursor: 'none', borderColor: 'hsl(var(--neon-pink))', boxShadow: 'var(--glow-pink)', color: 'hsl(var(--neon-pink))' }}
            >
              <FileText size={16} style={{ marginRight: '8px' }} />
              DECIPHER RESUME
            </button>

            {/* Launch Console */}
            <button 
              onClick={onOpenTerminal}
              className="cyber-btn"
              style={{ cursor: 'none', borderColor: 'hsl(var(--neon-green))', boxShadow: '0 0 10px rgba(0, 255, 90, 0.3)', color: 'hsl(var(--neon-green))' }}
            >
              <Terminal size={16} style={{ marginRight: '8px' }} />
              LAUNCH CONSOLE
            </button>
          </motion.div>
        </div>
      </div>
      
      {/* Bottom HUD bar line */}
      <div 
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.2), transparent)'
        }}
      />
    </section>
  );
};
