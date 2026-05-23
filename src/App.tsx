import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import { audioSynth } from './utils/audioSynth';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';

// Components
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { AudioToggle } from './components/AudioToggle';
import { CustomTerminal } from './components/CustomTerminal';
import { ChatBot } from './components/ChatBot';
import { MatrixRain } from './components/MatrixRain';
import { MiniGame } from './components/MiniGame';

import { Terminal as TermIcon, ShieldAlert, Cpu } from 'lucide-react';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const [isGameOpen, setIsGameOpen] = useState(false);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (isLoading) return;
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium inertia curve
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  // Bind Keyboard key listener ('/' key for console, Escape for close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isLoading) return;
      
      if (e.key === '/') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        audioSynth.playClick();
      } else if (e.key === 'Escape') {
        setIsTerminalOpen(false);
        setIsGameOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLoading]);

  const handleHeaderNavClick = (sectionId: string) => {
    audioSynth.playClick();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`app-root ${isMatrixActive ? 'matrix-active' : ''}`}>
      {/* Visual Overlay Scanlines & Ambient Radial Gradients */}
      <div className="scanlines" />
      <div className="cyber-bg-grid" />
      <div className="cyber-bg-radial" />
      <div className="neon-ambient-glow glow-purple-pos" />
      <div className="neon-ambient-glow glow-cyan-pos" />

      {/* Cyberpunk Matrix Rain overlay */}
      <MatrixRain isActive={isMatrixActive} />

      {/* Responsive Cursor */}
      <CustomCursor />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header Tactical Navigation Bar */}
            <header 
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: 'var(--header-height)',
                zIndex: 9900,
                background: 'hsla(var(--bg-darker) / 0.8)',
                backdropFilter: 'blur(12px) saturate(180%)',
                borderBottom: '1px solid rgba(0, 240, 255, 0.12)',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <div 
                className="container"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%'
                }}
              >
                {/* Tactical Logo */}
                <button 
                  onClick={() => handleHeaderNavClick('home')}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize: '16px',
                    color: 'white',
                    letterSpacing: '2px',
                    cursor: 'none'
                  }}
                >
                  <Cpu size={18} className="text-cyber-neon" style={{ animation: 'pulse-beacon 1.5s infinite' }} />
                  RITIK <span className="text-cyber-neon" style={{ textShadow: 'var(--glow-cyan)' }}>// CORE</span>
                </button>

                {/* Main desktop links */}
                <nav 
                  style={{ 
                    gap: '24px', 
                    fontFamily: 'var(--font-hud)',
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '1px'
                  }}
                  className="desktop-nav"
                >
                  {['home', 'about', 'skills', 'projects', 'experience', 'achievements', 'contact'].map((sect) => (
                    <button
                      key={sect}
                      onClick={() => handleHeaderNavClick(sect)}
                      style={{ 
                        color: 'rgba(255,255,255,0.7)', 
                        transition: 'color 0.2s', 
                        cursor: 'none',
                        textTransform: 'uppercase'
                      }}
                      onMouseEnter={() => audioSynth.playHover()}
                    >
                      {sect}
                    </button>
                  ))}
                </nav>

                {/* Console Trigger in navbar */}
                <button
                  onClick={() => setIsTerminalOpen(!isTerminalOpen)}
                  className="cyber-panel"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '6px 12px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: 'hsl(var(--neon-green))',
                    borderColor: 'rgba(0, 255, 90, 0.25)',
                    backgroundColor: 'rgba(0, 255, 90, 0.05)',
                    cursor: 'none'
                  }}
                  onMouseEnter={() => audioSynth.playHover()}
                >
                  <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-green))' }} />
                  <TermIcon size={12} />
                  CONSOLE [/]
                </button>
              </div>
            </header>

            {/* Main Sections */}
            <main>
              <Hero 
                onOpenTerminal={() => setIsTerminalOpen(true)} 
                onOpenGame={() => setIsGameOpen(true)} 
              />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Achievements />
              <Contact />
            </main>

            {/* Ambient Synthesizer Trigger Controls */}
            <AudioToggle />

            {/* Hacker Offline AI Chat Bot */}
            <ChatBot />

            {/* Decrypt Hacking MiniGame absolute popup Modal */}
            <AnimatePresence>
              {isGameOpen && (
                <div 
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 9998,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(4, 5, 11, 0.85)',
                    backdropFilter: 'blur(8px)',
                    padding: '24px'
                  }}
                >
                  {/* Backdrop Close trigger */}
                  <div 
                    style={{ position: 'absolute', inset: 0, zIndex: 1 }} 
                    onClick={() => setIsGameOpen(false)}
                  />
                  
                  <div style={{ position: 'relative', zIndex: 10, maxWidth: '400px', width: '100%' }}>
                    {/* Header close trigger inside modal */}
                    <button 
                      onClick={() => setIsGameOpen(false)}
                      className="cyber-panel"
                      style={{
                        position: 'absolute',
                        top: '-45px',
                        right: '0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        fontSize: '11px',
                        fontFamily: 'var(--font-hud)',
                        color: 'hsl(var(--neon-pink))',
                        borderColor: 'rgba(255,0,127,0.3)',
                        backgroundColor: 'rgba(255,0,127,0.05)',
                        cursor: 'none',
                        zIndex: 20
                      }}
                    >
                      <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-pink))' }} />
                      <ShieldAlert size={12} />
                      CLOSE [ESC]
                    </button>

                    <MiniGame onSuccess={() => {}} />
                  </div>
                </div>
              )}
            </AnimatePresence>

            {/* Cyber retro console panel */}
            <CustomTerminal 
              isOpen={isTerminalOpen}
              onClose={() => setIsTerminalOpen(false)}
              onToggleMatrix={() => setIsMatrixActive(!isMatrixActive)}
              onLaunchGame={() => {
                setIsTerminalOpen(false);
                setIsGameOpen(true);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
