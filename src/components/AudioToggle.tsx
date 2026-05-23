import React, { useState, useEffect } from 'react';
import { audioSynth } from '../utils/audioSynth';
import { Volume2, VolumeX } from 'lucide-react';

export const AudioToggle: React.FC = () => {
  const [muted, setMuted] = useState(true);

  // Sync state initially with audioSynth
  useEffect(() => {
    setMuted(audioSynth.getMuteState());
  }, []);

  const handleToggle = () => {
    const nextMute = !muted;
    audioSynth.setMute(nextMute);
    setMuted(nextMute);

    if (nextMute) {
      audioSynth.stopAmbientDrone();
    } else {
      audioSynth.playClick();
      audioSynth.startAmbientDrone();
    }
  };

  return (
    <button 
      onClick={handleToggle}
      className={`cyber-panel ${muted ? 'glow-pulse-purple' : 'glow-pulse-cyan'}`}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9990,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 16px',
        backgroundColor: 'rgba(6, 7, 19, 0.85)',
        borderColor: muted ? 'rgba(188, 0, 221, 0.3)' : 'rgba(0, 240, 255, 0.5)',
        cursor: 'none'
      }}
      title={muted ? "Unmute system sounds and drone loop" : "Mute system sounds"}
    >
      <div className="cyber-corner-brackets" />

      {/* Audio Icon */}
      <div style={{ color: muted ? 'hsl(var(--neon-purple))' : 'hsl(var(--neon-cyan))', display: 'flex', alignItems: 'center' }}>
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </div>

      {/* Animated Sound Wave bars */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '14px', width: '27px' }}>
        {muted ? (
          // Static muted state
          <>
            <div style={{ width: '3px', height: '3px', backgroundColor: 'hsl(var(--neon-purple))' }} />
            <div style={{ width: '3px', height: '3px', backgroundColor: 'hsl(var(--neon-purple))' }} />
            <div style={{ width: '3px', height: '3px', backgroundColor: 'hsl(var(--neon-purple))' }} />
            <div style={{ width: '3px', height: '3px', backgroundColor: 'hsl(var(--neon-purple))' }} />
            <div style={{ width: '3px', height: '3px', backgroundColor: 'hsl(var(--neon-purple))' }} />
          </>
        ) : (
          // Animated scaling soundwave columns
          <>
            <div className="sound-wave-bar" />
            <div className="sound-wave-bar" />
            <div className="sound-wave-bar" />
            <div className="sound-wave-bar" />
            <div className="sound-wave-bar" />
          </>
        )}
      </div>

      {/* Mini Label */}
      <span 
        style={{ 
          fontFamily: 'var(--font-hud)', 
          fontSize: '11px', 
          letterSpacing: '1.5px',
          fontWeight: 600,
          color: muted ? 'hsl(var(--neon-purple))' : 'hsl(var(--neon-cyan))',
          textShadow: muted ? '0 0 5px rgba(188, 0, 221, 0.4)' : '0 0 5px rgba(0, 240, 255, 0.5)'
        }}
      >
        {muted ? "AUDIO:OFF" : "AUDIO:ON"}
      </span>
    </button>
  );
};
