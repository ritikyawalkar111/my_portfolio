import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioSynth } from '../utils/audioSynth';
import { MessageSquare, X, Send, Bot, RefreshCw } from 'lucide-react';

interface Message {
  text: string;
  sender: 'ai' | 'user';
  timestamp: string;
}

const CHAT_RESPONSES: Record<string, string> = {
  default: "TRANS-CHANNEL OVERRIDE DETECTED. I am Ritik's cybernetic proxy assistant. Ask me about his 'skills', 'projects', 'achievements', or how to 'contact' him directly.",
  hello: "Greetings, netrunner. Secure neural path established. I can provide dossiers on Ritik Yawalkar. What classified data do you require? [skills/projects/contact]",
  hi: "Greetings, netrunner. Secure neural path established. I can provide dossiers on Ritik Yawalkar. What classified data do you require? [skills/projects/contact]",
  skills: "Ritik specializes in building futuristic digital experiences. Core stats: C++, Java, React, Node.js, FastAPIs. He is heavily invested in IoT hardware (Arduino/ESP32) and AI/ML model deployment (Python, Jupyter).",
  projects: "Featured architectures: 1. FluxForged (automated multi-tenant DevOps SaaS pipeline), 2. Smart Farm (ESP32 pH/moisture sensors automated irrigation), 3. WaveTrace (AI-contactless WiFi radar scanner).",
  achievements: "Honorable records: Winner of the AICTE Idea Lab Competition, Top 10 Finalist at Tech Pragyan National Hackathon, and Stock Verification Auditor Lead for ABB India.",
  contact: "Transmit frequencies directly to Ritik Yawalkar. Email: ritikyawalkar2021@gmail.com. Located in Maharashtra, India. Or use the terminal to ping his core.",
  resume: "To decrypt and download the secure resume CV PDF, activate the terminal shell by typing '/' or clicking the console icon, then launch the 'game' decryption protocol!",
  game: "Ah, the Breach Protocol game. An Easter egg grid match sequence. Solved entries unlock full clearance download protocols for Ritik's CV.",
  startup: "Ritik has a strong founder + startup hacker mentality. He loves rapid prototyping, joining hackathons to solve complex issues, and designing system structures that integrate sensors with server SaaS."
};

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      text: "NEURAL PROXY BRIDGE STABLE. Ask me about Ritik's skills, projects, achievements, or resume.", 
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    audioSynth.playClick();
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const query = inputVal.trim();
    if (!query) return;

    audioSynth.playClick();
    
    const userMsg: Message = {
      text: query,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let responseText = CHAT_RESPONSES.default;
      const parsedQuery = query.toLowerCase();

      // Simple keyword routing
      if (parsedQuery.includes('hello') || parsedQuery.includes('hey') || parsedQuery.includes('hi')) {
        responseText = CHAT_RESPONSES.hello;
      } else if (parsedQuery.includes('skill')) {
        responseText = CHAT_RESPONSES.skills;
      } else if (parsedQuery.includes('project')) {
        responseText = CHAT_RESPONSES.projects;
      } else if (parsedQuery.includes('contact') || parsedQuery.includes('email') || parsedQuery.includes('mail')) {
        responseText = CHAT_RESPONSES.contact;
      } else if (parsedQuery.includes('achievement') || parsedQuery.includes('win') || parsedQuery.includes('trophy')) {
        responseText = CHAT_RESPONSES.achievements;
      } else if (parsedQuery.includes('resume') || parsedQuery.includes('cv') || parsedQuery.includes('download')) {
        responseText = CHAT_RESPONSES.resume;
      } else if (parsedQuery.includes('game') || parsedQuery.includes('breach') || parsedQuery.includes('hack')) {
        responseText = CHAT_RESPONSES.game;
      } else if (parsedQuery.includes('startup') || parsedQuery.includes('founder') || parsedQuery.includes('business')) {
        responseText = CHAT_RESPONSES.startup;
      }

      const aiMsg: Message = {
        text: responseText,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      audioSynth.playHover();
    }, 1200);
  };

  return (
    <div style={{ position: 'fixed', bottom: '90px', right: '24px', zIndex: 9980 }}>
      {/* Chat launcher HUD button */}
      <button 
        onClick={handleToggle}
        className={`cyber-panel ${isOpen ? 'glow-pulse-pink' : 'glow-pulse-cyan'}`}
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(6, 7, 19, 0.9)',
          borderColor: isOpen ? 'hsl(var(--neon-pink))' : 'hsl(var(--neon-cyan))',
          color: isOpen ? 'hsl(var(--neon-pink))' : 'hsl(var(--neon-cyan))',
          boxShadow: isOpen ? 'var(--glow-pink)' : 'var(--glow-cyan)',
          cursor: 'none'
        }}
      >
        <MessageSquare size={20} />
      </button>

      {/* Chat window panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="cyber-panel"
            style={{
              position: 'absolute',
              bottom: '65px',
              right: '0',
              width: '320px',
              height: '420px',
              backgroundColor: 'rgba(6, 7, 19, 0.95)',
              borderColor: 'hsl(var(--neon-cyan))',
              boxShadow: '0 10px 30px rgba(0, 240, 255, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '4px'
            }}
          >
            <div className="cyber-corner-brackets" />

            {/* Header */}
            <div 
              className="hud-grid-header"
              style={{
                color: 'hsl(var(--neon-cyan))',
                background: 'rgba(0, 240, 255, 0.08)',
                borderBottom: '1px solid rgba(0, 240, 255, 0.2)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bot size={14} />
                <span style={{ fontSize: '11px', letterSpacing: '1px' }}>AI_PROXY_BOT V1.0</span>
              </div>
              <button onClick={handleToggle} style={{ color: 'inherit', display: 'flex', alignItems: 'center', cursor: 'none' }}>
                <X size={14} />
              </button>
            </div>

            {/* Message Area */}
            <div 
              style={{
                flexGrow: 1,
                overflowY: 'auto',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                fontFamily: 'var(--font-sans)',
                fontSize: '12.5px',
                lineHeight: '1.4'
              }}
            >
              {messages.map((msg, idx) => (
                <div 
                  key={idx}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    backgroundColor: msg.sender === 'user' ? 'rgba(255, 0, 127, 0.08)' : 'rgba(0, 240, 255, 0.05)',
                    border: msg.sender === 'user' ? '1px solid rgba(255, 0, 127, 0.3)' : '1px solid rgba(0, 240, 255, 0.2)',
                    padding: '8px 12px',
                    borderRadius: '4px',
                    color: msg.sender === 'user' ? 'white' : 'rgba(255, 255, 255, 0.85)',
                    position: 'relative'
                  }}
                >
                  <div>{msg.text}</div>
                  <div 
                    style={{ 
                      fontSize: '9px', 
                      color: 'rgba(255,255,255,0.3)', 
                      textAlign: 'right', 
                      marginTop: '4px',
                      fontFamily: 'var(--font-mono)' 
                    }}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '8px', color: 'hsl(var(--neon-cyan))' }}>
                  <RefreshCw size={12} style={{ animation: 'spin-clockwise 1s infinite linear' }} />
                  <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)' }}>DECRYPTING PING TRANSMISSION...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input form */}
            <form 
              onSubmit={handleSendMessage}
              style={{
                borderTop: '1px solid rgba(0, 240, 255, 0.15)',
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(0, 240, 255, 0.02)'
              }}
            >
              <input 
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                style={{
                  flexGrow: 1,
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  color: 'white',
                  fontSize: '12px',
                  fontFamily: 'var(--font-sans)',
                  caretColor: 'hsl(var(--neon-cyan))',
                  cursor: 'none'
                }}
                placeholder="Ask proxy about skills/projects..."
              />
              <button 
                type="submit" 
                style={{ 
                  color: 'hsl(var(--neon-cyan))', 
                  display: 'flex', 
                  alignItems: 'center',
                  cursor: 'none' 
                }}
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
