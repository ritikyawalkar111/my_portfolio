import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioSynth } from '../utils/audioSynth';
import { Compass, Calendar, MapPin, Users } from 'lucide-react';

interface JourneyNode {
  id: string;
  x: number; // grid position x
  y: number; // grid position y
  title: string;
  role: string;
  location: string;
  date: string;
  details: string;
  color: string;
}

const JOURNEY_MAP: JourneyNode[] = [
  {
    id: 'aicte',
    x: 15,
    y: 20,
    title: 'AICTE INNOVATION WORKSHOP',
    role: 'Innovation Pioneer',
    location: 'AICTE Idea Lab',
    date: '2024',
    details: 'Participated in advanced prototyping, hardware debugging, and system compilation protocols. Mastered ESP32 network setups and REST integrations with local cloud servers.',
    color: 'hsl(var(--neon-cyan))'
  },
  {
    id: 'ngo',
    x: 40,
    y: 65,
    title: 'NGO COMMUNITY VOLUNTEERING',
    role: 'Social Impact Lead',
    location: 'Maharashtra Regional Sector',
    date: '2024 - Present',
    details: 'Managed digital operations and community outreach databases. Designed offline systems to map rural farming metrics and provided digital accessibility tools.',
    color: 'hsl(var(--neon-purple))'
  },
  {
    id: 'fashion',
    x: 65,
    y: 30,
    title: 'CAMPUS FASHION WEEK',
    role: 'Event Operations Coordinator',
    location: 'University Core Arena',
    date: '2025',
    details: 'Coordinated visual displays, dynamic lighting schedules, sound mixers, and back-stage crew pipelines. Handled extreme time-crunch scheduling and live staging protocols.',
    color: 'hsl(var(--neon-pink))'
  },
  {
    id: 'startup',
    x: 85,
    y: 75,
    title: 'ENTREPRENEURSHIP CELL SUMMIT',
    role: 'Startup Strategy Director',
    location: 'Innovation Hub Incubator',
    date: '2025',
    details: 'Pitched SaaS CI/CD optimization metrics to industrial incubator coaches. Coordinated panel sessions mapping out next-generation IoT sensor integrations in agriculture.',
    color: 'hsl(var(--neon-yellow))'
  }
];

export const Experience: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<JourneyNode>(JOURNEY_MAP[0]);

  const handleNodeClick = (node: JourneyNode) => {
    audioSynth.playClick();
    setSelectedNode(node);
  };

  return (
    <section 
      id="experience" 
      style={{ 
        padding: '100px 0', 
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Header HUD */}
        <div style={{ marginBottom: '60px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="hud-badge" style={{ marginBottom: '10px' }}>
            TACTICAL: LEADERSHIP JOURNEY
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900 }}>
            LEADERSHIP <span className="text-cyber-neon" style={{ textShadow: 'var(--glow-cyan)' }}>MAP</span>
          </h2>
          <div style={{ width: '80px', height: '2px', background: 'hsl(var(--neon-cyan))', marginTop: '8px' }} />
        </div>

        {/* Map Visualizer Area */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '40px',
            alignItems: 'start'
          }}
        >
          {/* Journey Grid Map */}
          <div 
            className="cyber-panel"
            style={{ 
              height: '350px', 
              background: 'rgba(6, 7, 19, 0.8)',
              borderColor: 'rgba(0, 240, 255, 0.15)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div className="cyber-corner-brackets" />
            <div className="scanline-sweep-overlay" />
            
            {/* Interactive Grid Lines Background */}
            <div 
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'radial-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}
            />

            {/* Connecting Journey Line Vector (SVG) */}
            <svg 
              style={{ 
                position: 'absolute', 
                inset: 0, 
                width: '100%', 
                height: '100%', 
                zIndex: 1, 
                pointerEvents: 'none' 
              }}
            >
              <path
                d={`M ${JOURNEY_MAP[0].x}% ${JOURNEY_MAP[0].y}% 
                   L ${JOURNEY_MAP[1].x}% ${JOURNEY_MAP[1].y}% 
                   L ${JOURNEY_MAP[2].x}% ${JOURNEY_MAP[2].y}% 
                   L ${JOURNEY_MAP[3].x}% ${JOURNEY_MAP[3].y}%`}
                fill="none"
                stroke="rgba(0, 240, 255, 0.2)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
            </svg>

            {/* Interactive Map Nodes */}
            {JOURNEY_MAP.map((node) => {
              const isSelected = selectedNode.id === node.id;
              
              return (
                <button
                  key={node.id}
                  onClick={() => handleNodeClick(node)}
                  className="interactive-node"
                  style={{
                    position: 'absolute',
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10,
                    width: isSelected ? '26px' : '16px',
                    height: isSelected ? '26px' : '16px',
                    borderRadius: '50%',
                    backgroundColor: isSelected ? 'transparent' : node.color,
                    border: isSelected ? `2px solid ${node.color}` : 'none',
                    boxShadow: `0 0 10px ${node.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'none',
                    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)'
                  }}
                  title={node.title}
                >
                  {/* Selected Inner Pulse core */}
                  {isSelected && (
                    <div 
                      style={{ 
                        width: '8px', 
                        height: '8px', 
                        borderRadius: '50%', 
                        backgroundColor: node.color,
                        animation: 'pulse-beacon 1.5s infinite' 
                      }} 
                    />
                  )}
                </button>
              );
            })}

            {/* Map Grid labels */}
            <div style={{ position: 'absolute', bottom: '12px', left: '16px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(0,240,255,0.4)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Compass size={12} style={{ animation: 'spin-clockwise 4s infinite linear' }} />
              GRID COORDINATE RADIAL RADAR
            </div>
            <div style={{ position: 'absolute', top: '12px', right: '16px', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(0,240,255,0.4)' }}>
              SYS_MAP_BRIDGE v0.2
            </div>
          </div>

          {/* Node detail display panel */}
          <div style={{ minHeight: '350px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="cyber-panel"
                style={{
                  padding: '30px',
                  height: '100%',
                  backgroundColor: 'rgba(10, 11, 28, 0.75)',
                  borderColor: selectedNode.color,
                  boxShadow: `0 0 15px ${selectedNode.color}15`
                }}
              >
                <div className="cyber-corner-brackets" style={{ borderColor: selectedNode.color }} />

                <span 
                  style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '11px', 
                    color: selectedNode.color,
                    textShadow: `0 0 5px ${selectedNode.color}60`,
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  &gt;&gt; ENCRYPTED JOURNEY NODE CONNECTED
                </span>

                <h3 
                  style={{ 
                    fontSize: '22px', 
                    fontFamily: 'var(--font-display)', 
                    marginBottom: '6px',
                    fontWeight: 900
                  }}
                >
                  {selectedNode.title}
                </h3>

                <div 
                  style={{ 
                    fontFamily: 'var(--font-hud)', 
                    fontSize: '14px', 
                    fontWeight: 600,
                    color: 'white',
                    marginBottom: '16px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Users size={14} style={{ color: selectedNode.color }} />
                    {selectedNode.role}
                  </span>
                </div>

                <div 
                  style={{ 
                    display: 'flex', 
                    gap: '20px', 
                    fontSize: '12px', 
                    fontFamily: 'var(--font-mono)', 
                    color: 'rgba(255,255,255,0.5)',
                    marginBottom: '20px',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    paddingBottom: '12px'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={13} />
                    {selectedNode.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={13} />
                    {selectedNode.location}
                  </span>
                </div>

                <p 
                  style={{ 
                    fontSize: '14px', 
                    color: 'hsl(var(--text-secondary))', 
                    lineHeight: '1.6' 
                  }}
                >
                  {selectedNode.details}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
