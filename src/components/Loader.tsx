import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioSynth } from '../utils/audioSynth';
import { Terminal, Shield, RefreshCw } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'SYS: CONNECTING TO NETWORK PORT... SECURE',
  'SYS: DISCOVERING NEURAL CORES...',
  'SYS: CORES DETECTED [0x8B - RITIK.YAWALKAR.CORE]',
  'SYS: INITIALIZING GRAPHICS ACCELERATORS...',
  'SYS: MOUNTING IMMERSIVE HUD MODULES...',
  'SYS: LOADING 3D PARTICLE MATRIX...',
  'SYS: COMPILING CYBERPUNK STYLING PROTOCOLS...',
  'SYS: SYNTHESIZING DYNAMIC AUDIO DRIVERS...',
  'SYS: GENERATING BREACH PROTOCOLS...',
  'SYS: SYSTEM INTEGRITY CHECK... SUCCESS 100%',
  'SYS: ENCRYPTED CORRESPONDENCE CORE CONNECTED'
];

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [bootStep, setBootStep] = useState<'loading' | 'ready'>('loading');

  useEffect(() => {
    // Progress counter animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setBootStep('ready');
          return 100;
        }
        // Glitchy increments
        const increment = Math.random() > 0.8 ? Math.floor(Math.random() * 15) + 5 : Math.floor(Math.random() * 3) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Progress logs feeding
    const logIndex = Math.min(Math.floor((progress / 100) * BOOT_LOGS.length), BOOT_LOGS.length - 1);
    if (BOOT_LOGS[logIndex] && !logs.includes(BOOT_LOGS[logIndex])) {
      setLogs((prev) => [...prev, BOOT_LOGS[logIndex]]);
      // Play a short click for each loaded system log line
      audioSynth.playClick();
    }
  }, [progress, logs]);

  const handleBootSystem = () => {
    // Set audio to unmuted, play boot chime and start ambient cosmic hum!
    audioSynth.setMute(false);
    audioSynth.playBoot();
    audioSynth.startAmbientDrone();
    onComplete();
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#060713',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        overflow: 'hidden'
      }}
    >
      {/* HUD scanline effect */}
      <div className="scanlines" />
      <div className="cyber-bg-grid" />

      <div style={{ maxWidth: '600px', width: '100%', position: 'relative', zIndex: 10 }}>
        {/* Terminal Header */}
        <div 
          className="cyber-panel" 
          style={{ 
            borderColor: 'rgba(0, 240, 255, 0.25)', 
            padding: '24px',
            backgroundColor: 'rgba(6, 7, 19, 0.8)'
          }}
        >
          <div className="cyber-corner-brackets" />
          
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: '20px',
              borderBottom: '1px solid rgba(0, 240, 255, 0.15)',
              paddingBottom: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Terminal size={18} className="text-cyber-neon" />
              <span style={{ fontFamily: 'var(--font-hud)', letterSpacing: '1px', fontWeight: 600 }}>
                TACTICAL OS V3.2.0: RITIK_YAWALKAR
              </span>
            </div>
            <div className="hud-badge">SECURE</div>
          </div>

          {/* Loader Log Display */}
          <div 
            style={{ 
              height: '180px', 
              overflowY: 'hidden', 
              fontFamily: 'var(--font-mono)', 
              fontSize: '12px',
              color: 'hsl(var(--neon-green))',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              opacity: 0.85,
              marginBottom: '24px'
            }}
          >
            {logs.map((log, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
              >
                {log}
              </motion.div>
            ))}
            {bootStep === 'loading' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RefreshCw size={12} style={{ animation: 'spin-clockwise 1s infinite linear' }} />
                <span>COMMUNICATION BRIDGE STANDBY...</span>
              </div>
            )}
          </div>

          {/* Loader bar and values */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-hud)', fontSize: '14px', marginBottom: '8px' }}>
            <span>INIT SYSTEM BOOT STRAP</span>
            <span className="text-cyber-neon" style={{ fontWeight: 'bold' }}>{progress}%</span>
          </div>

          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
            <motion.div 
              style={{ 
                height: '100%', 
                background: 'linear-gradient(90deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))',
                boxShadow: '0 0 10px rgba(0, 240, 255, 0.7)'
              }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Access Button Trigger */}
        <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', height: '60px' }}>
          <AnimatePresence>
            {bootStep === 'ready' && (
              <motion.button 
                className="cyber-btn cyber-btn-cyan float-animation"
                onClick={handleBootSystem}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                style={{ cursor: 'none' }}
              >
                <Shield size={16} style={{ marginRight: '8px' }} />
                INITIALIZE SECURE SHELL
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
