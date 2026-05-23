import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioSynth } from '../utils/audioSynth';
import { Code, Layout, Server, Cpu, Wrench, Brain, Users } from 'lucide-react';

interface SkillItem {
  name: string;
  level: number; // 0-100 percentage
  category: 'programming' | 'frontend' | 'backend' | 'iot' | 'tools' | 'learning' | 'soft';
}

const SKILL_DATABASE: SkillItem[] = [
  // Programming
  { name: 'C++', level: 95, category: 'programming' },
  { name: 'Java', level: 90, category: 'programming' },
  { name: 'JavaScript', level: 90, category: 'programming' },
  { name: 'Python', level: 80, category: 'programming' },
  { name: 'C', level: 75, category: 'programming' },
  
  // Frontend
  { name: 'React.js', level: 90, category: 'frontend' },
  { name: 'Tailwind CSS', level: 85, category: 'frontend' },
  { name: 'HTML5/CSS3', level: 95, category: 'frontend' },
  
  // Backend
  { name: 'Node.js / Express', level: 80, category: 'backend' },
  { name: 'FastAPI', level: 75, category: 'backend' },
  { name: 'REST APIs / JSON', level: 85, category: 'backend' },
  
  // IoT Hardware
  { name: 'Arduino SDK', level: 90, category: 'iot' },
  { name: 'ESP32 / ESP8266', level: 85, category: 'iot' },
  { name: 'Sensor Calibration', level: 80, category: 'iot' },
  
  // Tools
  { name: 'Git & GitHub', level: 85, category: 'tools' },
  { name: 'VS Code', level: 90, category: 'tools' },
  { name: 'Postman API', level: 80, category: 'tools' },
  { name: 'Jupyter Notebook', level: 75, category: 'tools' },
  
  // Learning / Next-Gen
  { name: 'Machine Learning', level: 70, category: 'learning' },
  { name: 'Artificial Intelligence', level: 65, category: 'learning' },
  { name: 'Cloud & DevOps CI/CD', level: 70, category: 'learning' },
  
  // Soft Skills
  { name: 'Leadership & Auditing', level: 85, category: 'soft' },
  { name: 'Critical Thinking', level: 90, category: 'soft' },
  { name: 'Project Management', level: 80, category: 'soft' },
  { name: 'Team Communication', level: 90, category: 'soft' }
];

const CATEGORIES = [
  { id: 'all', label: 'ALL CORES', icon: null },
  { id: 'programming', label: 'PROGRAMMING', icon: <Code size={12} /> },
  { id: 'frontend', label: 'FRONTEND', icon: <Layout size={12} /> },
  { id: 'backend', label: 'BACKEND', icon: <Server size={12} /> },
  { id: 'iot', label: 'IoT HARDWARE', icon: <Cpu size={12} /> },
  { id: 'tools', label: 'DEV TOOLS', icon: <Wrench size={12} /> },
  { id: 'learning', label: 'AI & CLOUD', icon: <Brain size={12} /> },
  { id: 'soft', label: 'SOFT CORES', icon: <Users size={12} /> }
];

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredSkills = activeCategory === 'all' 
    ? SKILL_DATABASE 
    : SKILL_DATABASE.filter(s => s.category === activeCategory);

  const handleTabClick = (catId: string) => {
    audioSynth.playClick();
    setActiveCategory(catId);
  };

  const playHoverSound = () => {
    audioSynth.playHover();
  };

  return (
    <section 
      id="skills" 
      style={{ 
        padding: '100px 0', 
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Header HUD */}
        <div style={{ marginBottom: '50px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="hud-badge" style={{ marginBottom: '10px' }}>
            STATISTICS: PROFICIENCIES
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900 }}>
            SKILL <span className="text-cyber-neon" style={{ textShadow: 'var(--glow-cyan)' }}>GALAXY</span>
          </h2>
          <div style={{ width: '80px', height: '2px', background: 'hsl(var(--neon-cyan))', marginTop: '8px' }} />
        </div>

        {/* Tab Filters */}
        <div 
          style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '10px', 
            marginBottom: '40px',
            borderBottom: '1px solid rgba(0, 240, 255, 0.1)',
            paddingBottom: '20px'
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleTabClick(cat.id)}
              className={`cyber-panel ${activeCategory === cat.id ? 'glow-pulse-cyan' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                fontSize: '11px',
                fontFamily: 'var(--font-hud)',
                fontWeight: 'bold',
                letterSpacing: '1px',
                backgroundColor: activeCategory === cat.id ? 'rgba(0, 240, 255, 0.1)' : 'rgba(6, 7, 19, 0.6)',
                borderColor: activeCategory === cat.id ? 'hsl(var(--neon-cyan))' : 'rgba(255,255,255,0.1)',
                color: activeCategory === cat.id ? 'hsl(var(--neon-cyan))' : 'rgba(255,255,255,0.6)',
                cursor: 'none',
                transition: 'all 0.2s ease',
                borderRadius: '2px'
              }}
            >
              <div className="cyber-corner-brackets" style={{ borderColor: activeCategory === cat.id ? 'hsl(var(--neon-cyan))' : 'transparent' }} />
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid Display */}
        <motion.div 
          layout
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
            gap: '24px' 
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, delay: idx * 0.02 }}
                className="cyber-panel"
                style={{
                  padding: '24px',
                  backgroundColor: 'rgba(10, 11, 28, 0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '16px',
                  cursor: 'none'
                }}
                whileHover={{
                  y: -4,
                  borderColor: 'hsl(var(--neon-pink))',
                  boxShadow: 'var(--glow-pink)'
                }}
                onMouseEnter={playHoverSound}
              >
                <div className="cyber-corner-brackets" />

                {/* Circular Glowing Ring Meter */}
                <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                  <svg style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
                    {/* Background Ring */}
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      stroke="rgba(255, 255, 255, 0.05)"
                      strokeWidth="4"
                      fill="transparent"
                    />
                    {/* Animated Foreground Progress Ring */}
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="34"
                      stroke={skill.category === 'soft' ? 'hsl(var(--neon-purple))' : 'hsl(var(--neon-cyan))'}
                      strokeWidth="4"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 34}
                      initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - skill.level / 100) }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </svg>
                  {/* Percentage text centered inside ring */}
                  <div 
                    style={{ 
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: 'white'
                    }}
                  >
                    {skill.level}%
                  </div>
                </div>

                {/* Skill Name */}
                <span 
                  style={{ 
                    fontFamily: 'var(--font-display)', 
                    fontSize: '13px', 
                    fontWeight: 'bold', 
                    letterSpacing: '1px',
                    textAlign: 'center',
                    textTransform: 'uppercase'
                  }}
                >
                  {skill.name}
                </span>

                {/* Category small HUD badge */}
                <span 
                  style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '9px', 
                    color: 'rgba(255,255,255,0.4)',
                    textTransform: 'uppercase'
                  }}
                >
                  [{skill.category}]
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
