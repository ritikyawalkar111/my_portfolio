import React from 'react';
import { motion } from 'framer-motion';
import { audioSynth } from '../utils/audioSynth';
import { Award, Trophy, Bookmark, Globe } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    icon: <Trophy size={28} />,
    title: 'WINNER - AICTE IDEA LAB',
    subtitle: 'National Project Competition',
    desc: 'Awarded first place for engineering an automated IoT sensing prototype merging real-time sensor analytics with cloud microservices.'
  },
  {
    icon: <Award size={28} />,
    title: 'TOP 10 - TECH PRAGYAN',
    subtitle: 'National Level Hackathon',
    desc: 'Placed in top 10 nationwide for building WaveTrace WiFi-based object detection using real-time machine learning models.'
  },
  {
    icon: <Bookmark size={28} />,
    title: 'TEAM LEADER - ABB INDIA',
    subtitle: 'Physical Stock Verification Audit',
    desc: 'Selected to direct audit tracking pipelines, verifying complex components logistics and logistics logs under tight deadlines.'
  },
  {
    icon: <Globe size={28} />,
    title: 'WINNER - MYSTERY TRIVIA',
    subtitle: 'Campus Coding & Tech Trivia',
    desc: 'Outmatched 100+ netrunners in swift decryption, system networks, hardware integrations, and rapid puzzle solving.'
  }
];

export const Achievements: React.FC = () => {
  const playWinSound = () => {
    audioSynth.playSuccess();
  };

  return (
    <section 
      id="achievements" 
      style={{ 
        padding: '100px 0', 
        position: 'relative',
        backgroundColor: 'rgba(6, 7, 19, 0.4)' 
      }}
    >
      <div className="container">
        
        {/* Header HUD */}
        <div style={{ marginBottom: '60px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="hud-badge hud-badge-pink" style={{ marginBottom: '10px' }}>
            REGISTRY: SECURE ACCOMPLISHMENTS
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900 }}>
            GLOWING <span className="text-cyber-neon" style={{ textShadow: 'var(--glow-cyan)' }}>ACHIEVEMENTS</span>
          </h2>
          <div style={{ width: '80px', height: '2px', background: 'hsl(var(--neon-pink))', marginTop: '8px' }} />
        </div>

        {/* Grid Wall */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '30px' 
          }}
        >
          {ACHIEVEMENTS.map((ach, idx) => (
            <motion.div
              key={idx}
              className="cyber-panel"
              style={{
                padding: '30px',
                backgroundColor: 'rgba(10, 11, 28, 0.65)',
                borderColor: 'rgba(188, 0, 221, 0.25)',
                cursor: 'none'
              }}
              whileHover={{ 
                scale: 1.03,
                borderColor: 'hsl(var(--neon-pink))',
                boxShadow: 'var(--glow-pink)',
                y: -5
              }}
              onMouseEnter={playWinSound}
            >
              <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-pink))' }} />

              {/* Glowing Badge */}
              <div 
                style={{ 
                  color: 'hsl(var(--neon-pink))', 
                  marginBottom: '20px',
                  filter: 'drop-shadow(0 0 8px rgba(255, 0, 127, 0.6))',
                  display: 'inline-block'
                }}
              >
                {ach.icon}
              </div>

              {/* Title */}
              <h3 
                style={{ 
                  fontSize: '15px', 
                  fontFamily: 'var(--font-display)', 
                  fontWeight: 'bold',
                  marginBottom: '4px',
                  color: 'white' 
                }}
              >
                {ach.title}
              </h3>

              {/* Sub */}
              <div 
                style={{ 
                  fontSize: '11px', 
                  fontFamily: 'var(--font-mono)', 
                  color: 'hsl(var(--neon-yellow))',
                  marginBottom: '14px' 
                }}
              >
                {ach.subtitle}
              </div>

              {/* Desc */}
              <p style={{ fontSize: '12.5px', color: 'hsl(var(--text-secondary))', lineHeight: '1.5' }}>
                {ach.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
