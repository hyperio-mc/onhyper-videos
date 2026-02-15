import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

interface OutroSceneProps {
  startFrame: number;
  durationInFrames: number;
}

export const OutroScene: React.FC<OutroSceneProps> = ({
  startFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const localFrame = frame - startFrame;
  
  // Logo entrance with scale and glow
  const logoEntrance = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 80,
      stiffness: 100,
      mass: 0.5,
    },
  });
  
  // Tagline appears after logo
  const taglineEntrance = spring({
    frame: localFrame - 15,
    fps,
    config: {
      damping: 100,
      stiffness: 150,
    },
  });
  
  // Website URL entrance
  const urlEntrance = spring({
    frame: localFrame - 30,
    fps,
    config: {
      damping: 100,
      stiffness: 150,
    },
  });
  
  // Continuous rotation for decorative ring
  const rotation = frame * 0.5;
  
  // Pulsing glow
  const glowIntensity = Math.sin(frame * 0.08) * 0.2 + 0.8;
  
  // Fade in
  const fadeIn = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1a1a2e 50%, #0f0f23 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeIn,
      }}
    >
      {/* Animated background rings */}
      <div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          border: '2px solid rgba(59, 130, 246, 0.1)',
          transform: `rotate(${rotation}deg)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: '2px solid rgba(139, 92, 246, 0.08)',
          transform: `rotate(${-rotation * 0.5}deg)`,
        }}
      />
      
      {/* Center glow */}
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          background: `radial-gradient(circle, rgba(59, 130, 246, ${0.15 * glowIntensity}) 0%, transparent 70%)`,
        }}
      />
      
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
        }}
      >
        {/* Logo */}
        <div
          style={{
            transform: `scale(${interpolate(logoEntrance, [0, 1], [0.3, 1])})`,
            opacity: logoEntrance,
          }}
        >
          {/* Logo glow behind */}
          <div
            style={{
              position: 'absolute',
              inset: -20,
              background: `radial-gradient(ellipse, rgba(59, 130, 246, ${0.4 * glowIntensity}) 0%, transparent 70%)`,
              filter: 'blur(30px)',
            }}
          />
          
          {/* Logo box */}
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 32,
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 30px 60px rgba(59, 130, 246, 0.4)',
              position: 'relative',
            }}
          >
            <span
              style={{
                fontSize: 72,
                fontWeight: 800,
                color: '#ffffff',
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              }}
            >
              H
            </span>
          </div>
        </div>
        
        {/* Brand name */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            background: 'linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            transform: `translateY(${interpolate(taglineEntrance, [0, 1], [20, 0])}px)`,
            opacity: taglineEntrance,
            letterSpacing: '-0.03em',
          }}
        >
          OnHyper
        </div>
        
        {/* Tagline */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 500,
            color: '#64748b',
            transform: `translateY(${interpolate(taglineEntrance, [0, 1], [15, 0])}px)`,
            opacity: taglineEntrance,
            letterSpacing: '0.02em',
          }}
        >
          One API for every LLM
        </div>
        
        {/* URL */}
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            fontWeight: 600,
            color: '#3b82f6',
            padding: '12px 32px',
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: 16,
            border: '1px solid rgba(59, 130, 246, 0.2)',
            transform: `translateY(${interpolate(urlEntrance, [0, 1], [20, 0])}px)`,
            opacity: urlEntrance,
          }}
        >
          onhyper.io
        </div>
      </div>
    </AbsoluteFill>
  );
};