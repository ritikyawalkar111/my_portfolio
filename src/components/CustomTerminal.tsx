import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioSynth } from '../utils/audioSynth';
import { Terminal as TermIcon, X, Maximize2, Minimize2 } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'system' | 'user' | 'success' | 'error' | 'warning';
}

interface CustomTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleMatrix: () => void;
  onLaunchGame: () => void;
}

const ASCII_ART = `
██████╗ ██╗████████╗██╗██╗  ██╗   ██╗ █████╗ ██╗    ██╗ █████╗ ██╗     ██╗  ██╗ █████╗ ██████╗ 
██╔══██╗██║╚══██╔══╝██║██║  ╚██╗ ██╔╝██╔══██╗██║    ██║██╔══██╗██║     ██║  ██║██╔══██╗██╔══██╗
██████╔╝██║   ██║   ██║███████╚████╔╝ ███████║██║ █╗ ██║███████║██║     ███████║███████║██████╔╝
██╔══██╗██║   ██║   ██║██╔══██║╚██╔╝  ██╔══██║██║███╗██║██╔══██║██║     ██╔══██║██╔══██║██╔══██╗
██║  ██║██║   ██║   ██║██║  ██║ ██║   ██║  ██║╚███╔███╔╝██║  ██║███████╗██║  ██║██║  ██║██║  ██║
╚═╝  ╚═╝╚═╝   ╚═╝   ╚═╝╚═╝  ╚═╝ ╚═╝   ╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝
`;

export const CustomTerminal: React.FC<CustomTerminalProps> = ({ 
  isOpen, 
  onClose, 
  onToggleMatrix,
  onLaunchGame
}) => {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'RITIK_OS CORE PROTOCOL V4.0.9 ACTIVE', type: 'system' },
    { text: 'TYPE "help" TO SEE AVAILABLE SECURITY SHELL COMMANDS.', type: 'warning' },
    { text: '', type: 'system' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    // Scroll to bottom on new terminal lines
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    audioSynth.playClick();
    
    // Add user typed line to history
    const newHistory = [...history, { text: `Guest@RitikOS:~$ ${inputVal}`, type: 'user' as const }];
    setHistory(newHistory);
    setInputVal('');

    // Parse commands
    setTimeout(() => {
      processCommand(cmd);
    }, 100);
  };

  const processCommand = (cmd: string) => {
    const args = cmd.split(' ');
    const primaryCmd = args[0];

    let output: TerminalLine[] = [];

    switch (primaryCmd) {
      case 'help':
        output = [
          { text: '==================================================', type: 'system' },
          { text: 'AVAILABLE SHELL COMMANDS:', type: 'success' },
          { text: '  about      - Display Ritik\'s professional identity dossier', type: 'system' },
          { text: '  skills     - View classified technical skills & proficiency levels', type: 'system' },
          { text: '  projects   - Showcase top cloud SaaS, IoT, and AI deployments', type: 'system' },
          { text: '  matrix     - Toggle the matrix green digital rain overlay', type: 'system' },
          { text: '  game       - Run decryption Breach Protocol mini-game', type: 'system' },
          { text: '  contact    - Retrieve direct transmission channels', type: 'system' },
          { text: '  hack       - Initiate brute-force core network override script', type: 'warning' },
          { text: '  clear      - Wipe terminal scrollback buffer logs', type: 'system' },
          { text: '  close      - Exit the secure tactical console shell', type: 'system' },
          { text: '==================================================', type: 'system' }
        ];
        break;

      case 'about':
        output = [
          { text: '---------------- DOSSIER R-779 ----------------', type: 'success' },
          { text: 'NAME: Ritik Yawalkar', type: 'system' },
          { text: 'YEAR: 3rd Year B.Tech Information Technology student', type: 'system' },
          { text: 'FOCUS: Full-Stack Web, AI/ML Integrations, IoT Sensing, Cloud SaaS', type: 'system' },
          { text: 'MOTTO: "Building digital ecosystems merging physical sensors with scalable AI"', type: 'system' },
          { text: 'BIO: Passionate coder, team leader, startup enthusiast. Loves building automated irrigation systems, real-time CI/CD pipelines, and deep signal AI arrays at hackathons.', type: 'system' }
        ];
        break;

      case 'skills':
        output = [
          { text: '--- TECHNICAL SKILL PROFICIENCY ---', type: 'success' },
          { text: 'C++         [====================] 95%', type: 'system' },
          { text: 'Java        [==================..] 90%', type: 'system' },
          { text: 'JavaScript  [==================..] 90%', type: 'system' },
          { text: 'React.js    [==================..] 90%', type: 'system' },
          { text: 'Node.js/API [================....] 80%', type: 'system' },
          { text: 'Python/ML   [================....] 80%', type: 'system' },
          { text: 'IoT/ESP32   [==================..] 90%', type: 'system' },
          { text: 'Cloud/CICD  [==============......] 70%', type: 'system' }
        ];
        break;

      case 'projects':
        output = [
          { text: '--- CLASS-A DEPLOYED ECOSYSTEMS ---', type: 'success' },
          { text: '1. FluxForged: Cloud-Native Multi-Tenant CI/CD SaaS. Automated pipeline compilation core.', type: 'system' },
          { text: '2. IoT Smart Farm: ESP32 soil/pH sensing with automated irrigation dashboard overlays.', type: 'system' },
          { text: '3. WaveTrace: WiFi RSSI ML model contactless sensing for real-time human movement detection.', type: 'system' }
        ];
        break;

      case 'matrix':
        onToggleMatrix();
        output = [{ text: 'MATRIX OVERLAY TOGGLED. DIGITAL DRIFT EMITTED.', type: 'success' }];
        break;

      case 'game':
        onLaunchGame();
        output = [{ text: 'BREACH PROTOCOL SYSTEM LOCKED. REDIRECTING ENCRYPTED DISPLAY CORE...', type: 'success' }];
        break;

      case 'contact':
        output = [
          { text: '--- ENCRYPTED CHANNELS ---', type: 'success' },
          { text: 'EMAIL: ritikyawalkar2021@gmail.com', type: 'system' },
          { text: 'LOCATION: Maharashtra, India', type: 'system' },
          { text: 'STATUS: Available for Hackathons, Startups, Cloud & DevOps Roles', type: 'system' }
        ];
        break;

      case 'hack':
        // Run interactive hack text sequence
        audioSynth.playGlitch();
        setHistory((prev) => [...prev, { text: 'SYS: BOOTING FIREWALL DECRYPT METHOD...', type: 'warning' }]);
        
        let counter = 0;
        const fakeHackLogs = [
          'SYS: DETECTING LOCAL ROUTER GATEWAY... 192.168.1.1',
          'SYS: SENDING BRUTE-FORCE BUFFER STRINGS...',
          'SYS: INJECTING PAYLOAD AT INODE [0x8FA4]',
          'SYS: DEFUSING SECURITY SHIELDS... 40%',
          'SYS: DEFUSING SECURITY SHIELDS... 85%',
          'SYS: ENCRYPT CORE BYPASSED successfully!',
          'SYS: DOWNLOADING CREDENTIAL SCHEMAS...',
          'SYS: EXTRACTION COMPLETE.'
        ];

        const interval = setInterval(() => {
          if (counter < fakeHackLogs.length) {
            setHistory((prev) => [...prev, { text: fakeHackLogs[counter], type: 'warning' }]);
            audioSynth.playClick();
            counter++;
          } else {
            clearInterval(interval);
            // Render massive ASCII text
            setHistory((prev) => [
              ...prev,
              { text: ASCII_ART, type: 'success' },
              { text: 'SYS: SECURE NODE HACKED. RITIK CORES FULLY UNBLOCKED.', type: 'success' }
            ]);
            audioSynth.playSuccess();
          }
        }, 300);
        return; // Return early since arpeggios are handled asynchronously!

      case 'clear':
        setHistory([]);
        return;

      case 'close':
        onClose();
        return;

      default:
        output = [{ text: `SHELL: Command "${primaryCmd}" not recognized. Type "help" for classified catalog.`, type: 'error' }];
        break;
    }

    setHistory((prev) => [...prev, ...output, { text: '', type: 'system' }]);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="cyber-panel"
        style={{
          position: 'fixed',
          bottom: isFullscreen ? '0' : '24px',
          left: isFullscreen ? '0' : '24px',
          width: isFullscreen ? '100vw' : 'calc(100vw - 48px)',
          maxWidth: isFullscreen ? 'none' : '650px',
          height: isFullscreen ? '100vh' : 'var(--terminal-height)',
          zIndex: 9995,
          backgroundColor: 'rgba(6, 7, 19, 0.96)',
          borderColor: 'hsl(var(--neon-green))',
          boxShadow: '0 0 30px rgba(0, 255, 90, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: isFullscreen ? '0' : '4px'
        }}
      >
        <div className="cyber-corner-brackets" style={{ borderColor: 'hsl(var(--neon-green))' }} />

        {/* Terminal Header */}
        <div 
          className="hud-grid-header" 
          style={{ 
            background: 'rgba(0, 255, 102, 0.08)',
            borderBottom: '1px solid rgba(0, 255, 102, 0.25)',
            color: 'hsl(var(--neon-green))',
            textShadow: '0 0 5px rgba(0, 255, 102, 0.5)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TermIcon size={14} />
            <span style={{ fontSize: '12px' }}>RITIK_YAWALKAR@GUEST_SHELL:~$</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button 
              onClick={() => setIsFullscreen(!isFullscreen)} 
              style={{ color: 'inherit', display: 'flex', alignItems: 'center', cursor: 'none' }}
            >
              {isFullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
            </button>
            <button 
              onClick={onClose} 
              style={{ color: 'inherit', display: 'flex', alignItems: 'center', cursor: 'none' }}
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Command feed scroll area */}
        <div 
          style={{
            flexGrow: 1,
            overflowY: 'auto',
            padding: '16px',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            lineHeight: '1.6',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          {history.map((line, idx) => (
            <div 
              key={idx}
              style={{
                color: line.type === 'user' 
                  ? 'white' 
                  : line.type === 'success' 
                    ? 'hsl(var(--neon-green))' 
                    : line.type === 'error'
                      ? 'hsl(var(--neon-pink))'
                      : line.type === 'warning'
                        ? 'hsl(var(--neon-yellow))'
                        : 'rgba(0, 255, 102, 0.8)',
                whiteSpace: 'pre-wrap'
              }}
            >
              {line.text}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Input prompt bar */}
        <form 
          onSubmit={handleCommandSubmit}
          style={{
            borderTop: '1px solid rgba(0, 255, 102, 0.15)',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0, 255, 102, 0.02)'
          }}
        >
          <span style={{ color: 'hsl(var(--neon-green))', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
            Guest@RitikOS:~$
          </span>
          <input 
            ref={inputRef}
            type="text"
            className="terminal-input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            style={{
              flexGrow: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'white',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              caretColor: 'hsl(var(--neon-green))',
              cursor: 'none'
            }}
            placeholder="Type 'help' for catalog..."
          />
        </form>
      </motion.div>
    </AnimatePresence>
  );
};
