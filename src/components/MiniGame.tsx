import React, { useState, useEffect } from 'react';
import { audioSynth } from '../utils/audioSynth';
import { Shield, ShieldAlert, ShieldCheck, RotateCcw, Download } from 'lucide-react';

interface MiniGameProps {
  onSuccess: () => void;
}

const GRID_SIZE = 5;
const HEX_POOL = ['BD', '1C', 'E9', '55', '7A', 'FF'];

export const MiniGame: React.FC<MiniGameProps> = ({ onSuccess }) => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [sequence, setSequence] = useState<string[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<Array<[number, number]>>([]);
  const [activeRow, setActiveRow] = useState<number | null>(0); // Starts on Row 0
  const [activeCol, setActiveCol] = useState<number | null>(null);
  const [buffer, setBuffer] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');

  // Initialize Game Board
  const initGame = () => {
    // Generate Grid
    const newGrid: string[][] = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      newGrid[r] = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        newGrid[r][c] = HEX_POOL[Math.floor(Math.random() * HEX_POOL.length)];
      }
    }
    setGrid(newGrid);

    // Create target sequence from grid values to ensure it is solvable
    const seqLength = 3;
    const seq: string[] = [];
    let currRow = 0;
    let currCol = Math.floor(Math.random() * GRID_SIZE);
    seq.push(newGrid[currRow][currCol]);

    for (let i = 1; i < seqLength; i++) {
      if (i % 2 === 1) {
        // Vertical step in column
        let nextRow = currRow;
        while (nextRow === currRow) {
          nextRow = Math.floor(Math.random() * GRID_SIZE);
        }
        currRow = nextRow;
      } else {
        // Horizontal step in row
        let nextCol = currCol;
        while (nextCol === currCol) {
          nextCol = Math.floor(Math.random() * GRID_SIZE);
        }
        currCol = nextCol;
      }
      seq.push(newGrid[currRow][currCol]);
    }

    setSequence(seq);
    setSelectedIndices([]);
    setBuffer([]);
    setActiveRow(0);
    setActiveCol(null);
    setTimeLeft(35);
    setGameState('playing');
    audioSynth.playClick();
  };

  // Timer countdown hook
  useEffect(() => {
    if (gameState !== 'playing') return;

    if (timeLeft <= 0) {
      setGameState('lost');
      audioSynth.playGlitch();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, gameState]);

  // Check if buffer contains sequence
  useEffect(() => {
    if (gameState !== 'playing' || buffer.length === 0) return;

    // Check if the target sequence is a substring of the buffer
    const isMatched = () => {
      if (buffer.length < sequence.length) return false;
      
      // Match sliding window
      for (let i = 0; i <= buffer.length - sequence.length; i++) {
        let match = true;
        for (let j = 0; j < sequence.length; j++) {
          if (buffer[i + j] !== sequence[j]) {
            match = false;
            break;
          }
        }
        if (match) return true;
      }
      return false;
    };

    if (isMatched()) {
      setGameState('won');
      audioSynth.playAccessGranted();
      onSuccess();
    } else if (buffer.length >= 4) {
      // Buffer full and no match
      setGameState('lost');
      audioSynth.playGlitch();
    }
  }, [buffer, sequence, gameState, onSuccess]);

  const handleCellClick = (row: number, col: number) => {
    if (gameState !== 'playing') return;

    // Check if cell is already selected
    const isAlreadySelected = selectedIndices.some(([r, c]) => r === row && c === col);
    if (isAlreadySelected) {
      audioSynth.playGlitch();
      return;
    }

    // Check if valid direction
    const isValidRowStep = activeRow !== null && row === activeRow;
    const isValidColStep = activeCol !== null && col === activeCol;

    if (!isValidRowStep && !isValidColStep) {
      audioSynth.playGlitch();
      return;
    }

    // Process selection
    const value = grid[row][col];
    setBuffer((prev) => [...prev, value]);
    setSelectedIndices((prev) => [...prev, [row, col]]);
    audioSynth.playClick();

    // Alternate active row/col
    if (activeRow !== null) {
      setActiveRow(null);
      setActiveCol(col);
    } else {
      setActiveRow(row);
      setActiveCol(null);
    }
  };

  const isCellSelectable = (row: number, col: number) => {
    if (gameState !== 'playing') return false;
    const isAlreadySelected = selectedIndices.some(([r, c]) => r === row && c === col);
    if (isAlreadySelected) return false;
    
    if (activeRow !== null) return row === activeRow;
    if (activeCol !== null) return col === activeCol;
    return false;
  };

  // Mock Resume download key
  const handleDownload = () => {
    // Generate a simple dummy resume file download or open link
    audioSynth.playSuccess();
    const mockResumeUrl = 'https://raw.githubusercontent.com/ritikyawalkar/resume/main/Ritik_Yawalkar_Resume.pdf'; // Fallback raw placeholder
    window.open(mockResumeUrl, '_blank');
  };

  return (
    <div 
      className="cyber-panel" 
      style={{ 
        padding: '24px', 
        backgroundColor: 'rgba(10, 11, 28, 0.95)',
        borderColor: gameState === 'won' 
          ? 'hsl(var(--neon-green))' 
          : gameState === 'lost' 
            ? 'hsl(var(--neon-pink))' 
            : 'hsl(var(--neon-cyan))',
        width: '100%'
      }}
    >
      <div className="cyber-corner-brackets" />

      {/* Title */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          borderBottom: '1px solid rgba(0, 240, 255, 0.15)',
          paddingBottom: '12px',
          marginBottom: '20px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Shield size={16} className="text-cyber-neon" />
          <span style={{ fontFamily: 'var(--font-hud)', fontWeight: 'bold', fontSize: '13px' }}>
            BREACH_PROTOCOL.EXE : RESUME CORE DECIPHER
          </span>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
          {gameState === 'playing' ? (
            <span style={{ color: timeLeft < 10 ? 'hsl(var(--neon-pink))' : 'white' }}>
              TIMER: 00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
            </span>
          ) : (
            <span>CORE STATUS: {gameState.toUpperCase()}</span>
          )}
        </div>
      </div>

      {gameState === 'idle' && (
        <div style={{ textAlign: 'center', padding: '40px 10px' }}>
          <p style={{ fontFamily: 'var(--font-hud)', fontSize: '14px', marginBottom: '20px', color: 'hsl(var(--text-secondary))' }}>
            Bypass the encryption matrix to access and download Ritik's secured technical resume.
          </p>
          <button onClick={initGame} className="cyber-btn cyber-btn-cyan" style={{ cursor: 'none' }}>
            LOAD MATRIX DECIPHER
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Target Sequence Required */}
          <div style={{ background: 'rgba(0, 240, 255, 0.04)', border: '1px solid rgba(0, 240, 255, 0.1)', padding: '12px', borderRadius: '4px' }}>
            <span style={{ fontFamily: 'var(--font-hud)', fontSize: '11px', color: 'hsl(var(--text-muted))', display: 'block', marginBottom: '6px' }}>
              REQUIRED UPLOAD SEQUENCE:
            </span>
            <div style={{ display: 'flex', gap: '10px' }}>
              {sequence.map((seq, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '15px', 
                    fontWeight: 'bold',
                    color: buffer.includes(seq) && buffer.indexOf(seq) <= idx ? 'hsl(var(--neon-green))' : 'white',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '4px 10px',
                    borderRadius: '2px'
                  }}
                >
                  {seq}
                </div>
              ))}
            </div>
          </div>

          {/* Buffer Selection */}
          <div>
            <span style={{ fontFamily: 'var(--font-hud)', fontSize: '11px', color: 'hsl(var(--text-muted))', display: 'block', marginBottom: '6px' }}>
              DATA BUFFER:
            </span>
            <div style={{ display: 'flex', gap: '8px', minHeight: '30px' }}>
              {[0, 1, 2, 3].map((pos) => (
                <div 
                  key={pos} 
                  style={{ 
                    width: '35px', 
                    height: '35px', 
                    border: '1px dashed rgba(0, 240, 255, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    color: 'hsl(var(--neon-cyan))',
                    borderRadius: '2px'
                  }}
                >
                  {buffer[pos] || ''}
                </div>
              ))}
            </div>
          </div>

          {/* Decryption Grid */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, 
              gap: '6px',
              maxWidth: '320px',
              margin: '0 auto',
              width: '100%'
            }}
          >
            {grid.map((row, rIdx) => 
              row.map((cellValue, cIdx) => {
                const isSelected = selectedIndices.some(([r, c]) => r === rIdx && c === cIdx);
                const isSelectable = isCellSelectable(rIdx, cIdx);
                
                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    onClick={() => isSelectable && handleCellClick(rIdx, cIdx)}
                    style={{
                      aspectRatio: '1',
                      border: isSelected 
                        ? '1px solid rgba(255,255,255,0.05)'
                        : isSelectable 
                          ? '1px solid hsl(var(--neon-cyan))' 
                          : '1px solid rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '14px',
                      color: isSelected 
                        ? 'rgba(255,255,255,0.15)'
                        : isSelectable 
                          ? 'hsl(var(--neon-cyan))' 
                          : 'white',
                      backgroundColor: isSelected
                        ? 'transparent'
                        : isSelectable 
                          ? 'rgba(0, 240, 255, 0.08)' 
                          : 'rgba(255,255,255,0.02)',
                      boxShadow: isSelectable ? '0 0 8px rgba(0, 240, 255, 0.2)' : 'none',
                      borderRadius: '2px',
                      cursor: isSelectable ? 'none' : 'default',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {isSelected ? '--' : cellValue}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Won State */}
      {gameState === 'won' && (
        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
          <ShieldCheck size={48} style={{ color: 'hsl(var(--neon-green))', marginBottom: '14px', filter: 'drop-shadow(0 0 8px rgba(0, 255, 102, 0.5))' }} />
          <h4 style={{ color: 'hsl(var(--neon-green))', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>
            ACCESS GRANTED
          </h4>
          <p style={{ fontFamily: 'var(--font-hud)', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '24px' }}>
            Breach successful. Ritik Yawalkar's secure core decrypted. You may now retrieve the CV document.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
            <button onClick={handleDownload} className="cyber-btn cyber-btn-cyan" style={{ cursor: 'none' }}>
              <Download size={14} style={{ marginRight: '8px' }} />
              DOWNLOAD CV.PDF
            </button>
            <button onClick={initGame} className="cyber-btn" style={{ borderColor: 'rgba(255,255,255,0.2)', boxShadow: 'none', cursor: 'none' }}>
              <RotateCcw size={12} />
            </button>
          </div>
        </div>
      )}

      {/* Lost State */}
      {gameState === 'lost' && (
        <div style={{ textAlign: 'center', padding: '30px 10px' }}>
          <ShieldAlert size={48} style={{ color: 'hsl(var(--neon-pink))', marginBottom: '14px', filter: 'drop-shadow(0 0 8px rgba(255, 0, 127, 0.5))' }} />
          <h4 style={{ color: 'hsl(var(--neon-pink))', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>
            ACCESS DENIED
          </h4>
          <p style={{ fontFamily: 'var(--font-hud)', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '24px' }}>
            Security core lock-down engaged. Decryption sequence failed. Click below to retry.
          </p>
          <button onClick={initGame} className="cyber-btn cyber-btn-cyan" style={{ cursor: 'none' }}>
            <RotateCcw size={14} style={{ marginRight: '8px' }} />
            INITIALIZE RETRY
          </button>
        </div>
      )}
    </div>
  );
};
