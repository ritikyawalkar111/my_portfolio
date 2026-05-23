import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { audioSynth } from '../utils/audioSynth';
import { ExternalLink, Cpu, Database } from 'lucide-react';

// Project 1: Pipeline Logger simulation component
const PipelineSimulator: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([
    'SYS: STAGED PIPELINE FOR TRIGGER "MAIN"',
    'SYS: SPINNING DOCKER ALPINE CONTAINERS...',
    'SYS: INGESTING PROJECT DEPENDENCIES...'
  ]);

  useEffect(() => {
    const pipeSteps = [
      'RUNNER: NPM INSTALL COMPLETED IN 4.2s',
      'RUNNER: COMPILING TYPESCRIPT SCHEMAS... OK',
      'RUNNER: EXECUTING LINT CHECKS... 0 ERRORS',
      'SYS: MINIFYING HTML PRODUCTION BUFFER...',
      'DEPLOY: UPLOADING ASSETS TO AWS EDGE CDN...',
      'DEPLOY: CACHE INVALIDATION PINGED SUCCESSFULLY',
      'SUCCESS: RELEASE BUILD V4.1.0 ONLINE'
    ];

    let counter = 0;
    const interval = setInterval(() => {
      setLogs((prev) => {
        const next = [...prev, pipeSteps[counter]];
        if (next.length > 5) next.shift(); // Keep logs scrolling
        return next;
      });
      counter = (counter + 1) % pipeSteps.length;
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      style={{
        background: '#04050b',
        border: '1px solid rgba(0, 240, 255, 0.15)',
        padding: '12px',
        borderRadius: '3px',
        fontFamily: 'var(--font-mono)',
        fontSize: '10.5px',
        color: 'hsl(var(--neon-green))',
        height: '110px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ff007f', borderBottom: '1px solid rgba(255,0,127,0.1)', paddingBottom: '3px', marginBottom: '4px' }}>
        <span>CORE: SAAS_RUNNER_01</span>
        <span style={{ animation: 'pulse-beacon 1s infinite' }}>[ACTIVE]</span>
      </div>
      {logs.map((log, idx) => (
        <div key={idx}>&gt; {log}</div>
      ))}
    </div>
  );
};

// Project 2: Farm Sensor simulator component
const FarmSensorSimulator: React.FC = () => {
  const [moisture, setMoisture] = useState(55);
  const [ph, setPh] = useState(6.4);

  useEffect(() => {
    const interval = setInterval(() => {
      setMoisture((prev) => {
        const delta = (Math.random() - 0.5) * 4;
        return Math.max(30, Math.min(80, Math.round(prev + delta)));
      });
      setPh((prev) => {
        const delta = (Math.random() - 0.5) * 0.1;
        return Math.max(5.5, Math.min(8.0, Math.round((prev + delta) * 10) / 10));
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      style={{
        background: '#04050b',
        border: '1px solid rgba(255, 0, 127, 0.15)',
        padding: '12px',
        borderRadius: '3px',
        fontFamily: 'var(--font-mono)',
        height: '110px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'hsl(var(--neon-cyan))', fontSize: '11px', borderBottom: '1px solid rgba(0, 240, 255, 0.1)', paddingBottom: '3px' }}>
        <span>FIELD STATION: #B7</span>
        <span>IRRIGATION: AUTO</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', margin: '6px 0' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>MOISTURE</div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'hsl(var(--neon-green))' }}>{moisture}%</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>SOIL pH</div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'hsl(var(--neon-yellow))' }}>{ph}</div>
        </div>
      </div>

      {/* Mini graphical grid simulation */}
      <div style={{ display: 'flex', gap: '3px', height: '15px', alignItems: 'flex-end', padding: '0 4px' }}>
        {[...Array(15)].map((_, i) => {
          const barHeight = Math.floor(Math.random() * 10) + 4;
          return (
            <div 
              key={i} 
              style={{ 
                flexGrow: 1, 
                height: `${barHeight}px`, 
                backgroundColor: moisture > 50 ? 'hsl(var(--neon-cyan))' : 'hsl(var(--neon-purple))',
                opacity: 0.7 
              }} 
            />
          );
        })}
      </div>
    </div>
  );
};

// Project 3: Sonar / Radar scan wave component
const RadarScanner: React.FC = () => {
  return (
    <div 
      style={{
        background: '#04050b',
        border: '1px solid rgba(188, 0, 221, 0.15)',
        padding: '12px',
        borderRadius: '3px',
        fontFamily: 'var(--font-mono)',
        height: '110px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Target Marker */}
      <div 
        style={{
          position: 'absolute',
          width: '12px',
          height: '12px',
          border: '1px solid hsl(var(--neon-pink))',
          borderRadius: '50%',
          backgroundColor: 'rgba(255,0,127,0.3)',
          top: '30px',
          left: '45%',
          animation: 'pulse-beacon 1.2s infinite'
        }}
      />
      
      {/* Glowing Radar sweeps */}
      <div 
        style={{
          position: 'absolute',
          width: '180px',
          height: '180px',
          border: '1px solid rgba(0, 240, 255, 0.12)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div 
          style={{
            width: '100px',
            height: '100px',
            border: '1px dashed rgba(188, 0, 221, 0.25)',
            borderRadius: '50%'
          }}
        />
        
        {/* Sweep line */}
        <div 
          style={{
            position: 'absolute',
            width: '50%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, hsl(var(--neon-cyan)))',
            transformOrigin: 'left center',
            top: '50%',
            left: '50%',
            animation: 'spin-clockwise 3s infinite linear'
          }}
        />
      </div>

      <div style={{ position: 'absolute', bottom: '6px', left: '10px', fontSize: '9px', color: 'rgba(0, 240, 255, 0.6)' }}>
        WIFI_RSSI: SENSING...
      </div>
      <div style={{ position: 'absolute', top: '6px', right: '10px', fontSize: '9px', color: 'hsl(var(--neon-pink))' }}>
        AI_MODEL: DETECTED_1
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  const playHoverSound = () => {
    audioSynth.playHover();
  };

  return (
    <section 
      id="projects" 
      style={{ 
        padding: '100px 0', 
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Header HUD */}
        <div style={{ marginBottom: '60px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="hud-badge hud-badge-pink" style={{ marginBottom: '10px' }}>
            ARCHIVES: CLASS-A SYSTEMS
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900 }}>
            FEATURED <span className="text-cyber-neon" style={{ textShadow: 'var(--glow-cyan)' }}>PROJECTS</span>
          </h2>
          <div style={{ width: '80px', height: '2px', background: 'hsl(var(--neon-pink))', marginTop: '8px' }} />
        </div>

        {/* Projects Grid */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', 
            gap: '30px' 
          }}
        >
          {/* Project 1: FluxForged */}
          <motion.div
            className="cyber-panel"
            style={{ 
              padding: '30px', 
              backgroundColor: 'rgba(10, 11, 28, 0.55)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'none'
            }}
            whileHover={{ y: -6, borderColor: 'hsl(var(--neon-cyan))', boxShadow: 'var(--glow-cyan)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onMouseEnter={playHoverSound}
          >
            <div className="cyber-corner-brackets" />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="font-mono-tag">[01_DEVOPSSaaS]</span>
                <div style={{ display: 'flex', gap: '12px', color: 'rgba(255,255,255,0.6)' }}>
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="16" width="16">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                    <path d="M9 18c-4.51 2-5-2-7-2"></path>
                  </svg>
                  <ExternalLink size={16} />
                </div>
              </div>

              <h3 style={{ fontSize: '20px', fontFamily: 'var(--font-display)', marginBottom: '12px' }}>
                FLUXFORGED
              </h3>
              
              <p style={{ fontSize: '13px', color: 'hsl(var(--text-secondary))', lineHeight: '1.6', marginBottom: '20px' }}>
                Cloud-native multi-tenant CI/CD SaaS platform. Automated compilation triggers, isolated serverless sandbox execution routing, and real-time dashboard log overlays.
              </p>

              {/* Simulated active visualization */}
              <div style={{ marginBottom: '24px' }}>
                <PipelineSimulator />
              </div>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="hud-badge">REACT.JS</span>
              <span className="hud-badge">FASTAPI</span>
              <span className="hud-badge">CI/CD</span>
              <span className="hud-badge">AWS</span>
            </div>
          </motion.div>

          {/* Project 2: IoT Smart Farming */}
          <motion.div
            className="cyber-panel"
            style={{ 
              padding: '30px', 
              backgroundColor: 'rgba(10, 11, 28, 0.55)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'none'
            }}
            whileHover={{ y: -6, borderColor: 'hsl(var(--neon-pink))', boxShadow: 'var(--glow-pink)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onMouseEnter={playHoverSound}
          >
            <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-pink))' }} />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="font-mono-tag" style={{ color: 'hsl(var(--neon-pink))' }}>[02_HARDWARE]</span>
                <div style={{ display: 'flex', gap: '12px', color: 'rgba(255,255,255,0.6)' }}>
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="16" width="16">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                    <path d="M9 18c-4.51 2-5-2-7-2"></path>
                  </svg>
                  <Cpu size={16} />
                </div>
              </div>

              <h3 style={{ fontSize: '20px', fontFamily: 'var(--font-display)', marginBottom: '12px' }}>
                IoT AGRICULTURE MONITOR
              </h3>
              
              <p style={{ fontSize: '13px', color: 'hsl(var(--text-secondary))', lineHeight: '1.6', marginBottom: '20px' }}>
                ESP32 hardware farming matrix. Ingests pH levels, soil moisture ratios, and ambient humidity. Automated solar-powered irrigation solenoids with live web dashboard triggers.
              </p>

              {/* Simulated active visualization */}
              <div style={{ marginBottom: '24px' }}>
                <FarmSensorSimulator />
              </div>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="hud-badge hud-badge-pink">ESP32</span>
              <span className="hud-badge hud-badge-pink">ARDUINO</span>
              <span className="hud-badge hud-badge-pink">REACT</span>
              <span className="hud-badge hud-badge-pink">SENSORS</span>
            </div>
          </motion.div>

          {/* Project 3: WaveTrace WiFi sensing */}
          <motion.div
            className="cyber-panel"
            style={{ 
              padding: '30px', 
              backgroundColor: 'rgba(10, 11, 28, 0.55)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'none'
            }}
            whileHover={{ y: -6, borderColor: 'hsl(var(--neon-purple))', boxShadow: 'var(--glow-purple)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onMouseEnter={playHoverSound}
          >
            <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-purple))' }} />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="font-mono-tag" style={{ color: 'hsl(var(--neon-purple))' }}>[03_AISIGNAL]</span>
                <div style={{ display: 'flex', gap: '12px', color: 'rgba(255,255,255,0.6)' }}>
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="16" width="16">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                    <path d="M9 18c-4.51 2-5-2-7-2"></path>
                  </svg>
                  <Database size={16} />
                </div>
              </div>

              <h3 style={{ fontSize: '20px', fontFamily: 'var(--font-display)', marginBottom: '12px' }}>
                WAVETRACE
              </h3>
              
              <p style={{ fontSize: '13px', color: 'hsl(var(--text-secondary))', lineHeight: '1.6', marginBottom: '20px' }}>
                Contactless human object sensing algorithm. Deciphers fine WiFi signal variation anomalies (RSSI) in real-time utilizing a custom neural classifier in Python.
              </p>

              {/* Simulated active visualization */}
              <div style={{ marginBottom: '24px' }}>
                <RadarScanner />
              </div>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="hud-badge" style={{ borderColor: 'hsl(var(--neon-purple))', color: 'hsl(var(--neon-purple))' }}>PYTHON</span>
              <span className="hud-badge" style={{ borderColor: 'hsl(var(--neon-purple))', color: 'hsl(var(--neon-purple))' }}>AI / ML</span>
              <span className="hud-badge" style={{ borderColor: 'hsl(var(--neon-purple))', color: 'hsl(var(--neon-purple))' }}>WIFI RSSI</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
