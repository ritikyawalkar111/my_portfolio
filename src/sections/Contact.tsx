import React, { useState } from 'react';
import { audioSynth } from '../utils/audioSynth';
import { Send, Mail, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    audioSynth.playClick();
    setIsSubmitting(true);

    // Simulate database pipeline upload
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setForm({ name: '', email: '', message: '' });
      audioSynth.playSuccess();

      // Reset success status after 4s
      setTimeout(() => setIsSuccess(false), 4000);
    }, 1800);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const playHoverSound = () => {
    audioSynth.playHover();
  };

  return (
    <section 
      id="contact" 
      style={{ 
        padding: '100px 0 140px 0', 
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Header HUD */}
        <div style={{ marginBottom: '60px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="hud-badge" style={{ marginBottom: '10px' }}>
            BRIDGE: ESTABLISH TRANSMISSION
          </div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900 }}>
            CONTACT <span className="text-cyber-neon" style={{ textShadow: 'var(--glow-cyan)' }}>TERMINAL</span>
          </h2>
          <div style={{ width: '80px', height: '2px', background: 'hsl(var(--neon-cyan))', marginTop: '8px' }} />
        </div>

        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '50px' 
          }}
        >
          {/* Classified Frequencies Info */}
          <div>
            <h3 
              style={{ 
                fontFamily: 'var(--font-hud)', 
                fontSize: '22px', 
                color: 'white', 
                letterSpacing: '1px', 
                marginBottom: '20px' 
              }}
            >
              &gt;&gt; DIRECT FREQUENCY TRANSMISSION
            </h3>

            <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '15px', lineHeight: '1.6', marginBottom: '30px' }}>
              Ping my core system networks for hackathon collabs, startup development roles, CI/CD pipeline automation engineering, or custom hardware integrations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
              {/* Email */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div 
                  className="cyber-panel"
                  style={{ 
                    width: '45px', 
                    height: '45px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'hsl(var(--neon-cyan))',
                    backgroundColor: 'rgba(0, 240, 255, 0.05)'
                  }}
                >
                  <div className="cyber-corner-brackets" />
                  <Mail size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.4)' }}>
                    SECURE_EMAIL_BRIDGE:
                  </div>
                  <a 
                    href="mailto:ritikyawalkar2021@gmail.com" 
                    style={{ fontSize: '15px', fontWeight: 'bold', color: 'white', cursor: 'none' }}
                    onMouseEnter={playHoverSound}
                  >
                    ritikyawalkar2021@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div 
                  className="cyber-panel"
                  style={{ 
                    width: '45px', 
                    height: '45px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'hsl(var(--neon-pink))',
                    backgroundColor: 'rgba(255, 0, 127, 0.05)'
                  }}
                >
                  <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-pink))' }} />
                  <MapPin size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'rgba(255,255,255,0.4)' }}>
                    TACTICAL_STATION:
                  </div>
                  <span style={{ fontSize: '15px', fontWeight: 'bold', color: 'white' }}>
                    Maharashtra, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Grid nodes */}
            <div style={{ display: 'flex', gap: '16px' }}>
              <a 
                href="https://github.com/ritikyawalkar111" 
                target="_blank" 
                rel="noreferrer"
                className="cyber-panel"
                style={{ 
                  width: '50px', 
                  height: '50px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'none'
                }}
                onMouseEnter={playHoverSound}
              >
                <div className="cyber-corner-brackets" />
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>

              <a 
                href="https://linkedin.com/in/ritik-yawalkar" 
                target="_blank" 
                rel="noreferrer"
                className="cyber-panel"
                style={{ 
                  width: '50px', 
                  height: '50px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'hsl(var(--neon-cyan))',
                  cursor: 'none'
                }}
                onMouseEnter={playHoverSound}
              >
                <div className="cyber-corner-brackets" />
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          {/* Glowing input form */}
          <div>
            <form 
              onSubmit={handleSubmit}
              className="cyber-panel"
              style={{ 
                padding: '30px', 
                backgroundColor: 'rgba(10, 11, 28, 0.75)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}
            >
              <div className="cyber-corner-brackets" />
              
              {/* Success Banner */}
              {isSuccess && (
                <div 
                  style={{ 
                    background: 'rgba(0, 255, 102, 0.08)', 
                    border: '1px solid hsl(var(--neon-green))', 
                    color: 'hsl(var(--neon-green))',
                    padding: '12px',
                    fontFamily: 'var(--font-hud)',
                    fontSize: '13px',
                    letterSpacing: '1px',
                    textAlign: 'center',
                    textShadow: '0 0 5px rgba(0, 255, 102, 0.4)',
                    borderRadius: '2px'
                  }}
                >
                  TRANSMISSION COMPLETELY LOGGED. STANDBY.
                </div>
              )}

              {/* Name field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontFamily: 'var(--font-hud)', fontSize: '11px', letterSpacing: '1px', color: 'rgba(255,255,255,0.6)' }}>
                  IDENTIFIER NAME
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    background: '#04050b',
                    border: '1px solid rgba(255,255,255,0.15)',
                    outline: 'none',
                    color: 'white',
                    padding: '12px 16px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13.5px',
                    borderRadius: '3px',
                    caretColor: 'hsl(var(--neon-cyan))',
                    cursor: 'none'
                  }}
                  placeholder="Enter name / company..."
                />
              </div>

              {/* Email field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontFamily: 'var(--font-hud)', fontSize: '11px', letterSpacing: '1px', color: 'rgba(255,255,255,0.6)' }}>
                  REPLY EMAIL CORRESPONDENCE
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: '100%',
                    background: '#04050b',
                    border: '1px solid rgba(255,255,255,0.15)',
                    outline: 'none',
                    color: 'white',
                    padding: '12px 16px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13.5px',
                    borderRadius: '3px',
                    caretColor: 'hsl(var(--neon-cyan))',
                    cursor: 'none'
                  }}
                  placeholder="Enter contact email..."
                />
              </div>

              {/* Message field */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontFamily: 'var(--font-hud)', fontSize: '11px', letterSpacing: '1px', color: 'rgba(255,255,255,0.6)' }}>
                  TRANSMISSION CORE CONTENT
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  style={{
                    width: '100%',
                    background: '#04050b',
                    border: '1px solid rgba(255,255,255,0.15)',
                    outline: 'none',
                    color: 'white',
                    padding: '12px 16px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13.5px',
                    borderRadius: '3px',
                    caretColor: 'hsl(var(--neon-cyan))',
                    cursor: 'none',
                    resize: 'none'
                  }}
                  placeholder="Write message details..."
                />
              </div>

              {/* Submit btn */}
              <button 
                type="submit" 
                className={`cyber-btn cyber-btn-cyan ${isSubmitting ? 'glow-pulse-cyan' : ''}`}
                style={{ width: '100%', cursor: 'none', height: '48px' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>TRANSMITTING CORE BLOCK...</span>
                ) : (
                  <>
                    <Send size={14} style={{ marginRight: '8px' }} />
                    TRANSMIT SECURE NODE
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
