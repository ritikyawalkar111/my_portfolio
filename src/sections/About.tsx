import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award, Rocket, Cpu } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

const CORE_PILLARS = [
  {
    icon: <Cpu size={24} />,
    title: 'IoT HARDWARE',
    desc: 'Connecting physical environments using microcontrollers like ESP32 & Arduino. Building automated ph, moisture sensing networks.'
  },
  {
    icon: <Target size={24} />,
    title: 'AI/ML INTEGRATIONS',
    desc: 'Deploying intelligence into workflows. Writing ML classifiers and wifi signal wave tracking algorithms in Python.'
  },
  {
    icon: <Rocket size={24} />,
    title: 'CLOUD-NATIVE SAAS',
    desc: 'Engineering multi-tenant pipeline architectures, CI/CD runners, serverless routes, and scalable databases.'
  },
  {
    icon: <Award size={24} />,
    title: 'STARTUP HACKER',
    desc: 'Passionate about rapid prototyping, entrepreneurship workshops, and winning hackathons under crunch timelines.'
  }
];

export const About: React.FC = () => {
  const playHoverSound = () => {
    audioSynth.playHover();
  };

  return (
    <section 
      id="about" 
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
            DOSSIER: RITIK_YAWALKAR.CFG
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900 }}>
            NEURAL <span className="text-cyber-neon" style={{ textShadow: 'var(--glow-cyan)' }}>BIOGRAPHY</span>
          </h2>
          <div style={{ width: '80px', height: '2px', background: 'hsl(var(--neon-pink))', marginTop: '8px' }} />
        </div>

        {/* Bio Story Section */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '40px',
            alignItems: 'center',
            marginBottom: '80px'
          }}
        >
          <div>
            <h3 
              style={{ 
                fontFamily: 'var(--font-hud)', 
                fontSize: '22px', 
                color: 'white', 
                letterSpacing: '1px', 
                marginBottom: '16px' 
              }}
            >
              &gt; THIRD-YEAR B.TECH INFORMATION TECHNOLOGY STUDENT
            </h3>
            
            <p 
              style={{ 
                color: 'hsl(var(--text-secondary))', 
                fontSize: '15px', 
                lineHeight: '1.7', 
                marginBottom: '20px' 
              }}
            >
              Based in Maharashtra, India. I am a passionate and creative coder who merges the physical logic of IoT sensing networks with the cognitive powers of AI, cloud pipelines, and modern visual gaming environments.
            </p>
            
            <p 
              style={{ 
                color: 'hsl(var(--text-secondary))', 
                fontSize: '15px', 
                lineHeight: '1.7',
                marginBottom: '30px' 
              }}
            >
              My goal is to design applications that feel responsive, organic, and beautifully integrated. I love joining hackathons, leading teams during technical stock audits, and absorbing cutting-edge startup workflows.
            </p>

            {/* Quick Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div 
                className="cyber-panel" 
                style={{ padding: '16px', background: 'rgba(255, 0, 127, 0.03)', borderColor: 'rgba(255, 0, 127, 0.15)' }}
              >
                <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-pink))' }} />
                <span style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'hsl(var(--neon-pink))' }}>
                  CLASSIFICATION:
                </span>
                <span style={{ fontSize: '15px', fontFamily: 'var(--font-hud)', fontWeight: 'bold' }}>
                  STUDENT INNOVATOR
                </span>
              </div>

              <div 
                className="cyber-panel" 
                style={{ padding: '16px', background: 'rgba(0, 240, 255, 0.03)', borderColor: 'rgba(0, 240, 255, 0.15)' }}
              >
                <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-cyan))' }} />
                <span style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'hsl(var(--neon-cyan))' }}>
                  HQ STATIONS:
                </span>
                <span style={{ fontSize: '15px', fontFamily: 'var(--font-hud)', fontWeight: 'bold' }}>
                  MAHARASHTRA, IN
                </span>
              </div>
            </div>
          </div>

          {/* 3D Pillars Cards */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
              gap: '20px' 
            }}
          >
            {CORE_PILLARS.map((p, idx) => (
              <motion.div
                key={idx}
                className="cyber-panel"
                style={{ 
                  padding: '24px', 
                  backgroundColor: 'rgba(10, 11, 28, 0.6)',
                  cursor: 'none'
                }}
                whileHover={{ 
                  scale: 1.03, 
                  y: -5,
                  borderColor: 'hsl(var(--neon-cyan))',
                  boxShadow: 'var(--glow-cyan)' 
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                onMouseEnter={playHoverSound}
              >
                <div className="cyber-corner-brackets" />
                <div 
                  style={{ 
                    color: 'hsl(var(--neon-cyan))', 
                    marginBottom: '16px',
                    filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.5))' 
                  }}
                >
                  {p.icon}
                </div>
                <h4 
                  style={{ 
                    fontFamily: 'var(--font-display)', 
                    fontSize: '13px', 
                    fontWeight: 'bold', 
                    marginBottom: '8px',
                    letterSpacing: '1.5px' 
                  }}
                >
                  {p.title}
                </h4>
                <p style={{ fontSize: '12px', color: 'hsl(var(--text-secondary))', lineHeight: '1.5' }}>
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
