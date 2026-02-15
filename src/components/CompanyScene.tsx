import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

interface CompanySceneProps {
  companyName: string;
  startFrame: number;
  durationInFrames: number;
}

export const CompanyScene: React.FC<CompanySceneProps> = ({
  companyName,
  startFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const localFrame = frame - startFrame;
  
  // Fade in
  const fadeIn = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  // Company name entrance
  const companySlide = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 100,
      stiffness: 150,
      mass: 0.7,
    },
  });
  
  // "at" text animation
  const atTextOpacity = interpolate(localFrame, [10, 25], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  // Context hook animation
  const hookEntrance = spring({
    frame: localFrame - 30,
    fps,
    config: {
      damping: 100,
      stiffness: 120,
    },
  });
  
  // Fade out
  const fadeOut = interpolate(localFrame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1) 0%, transparent 60%)',
        }}
      />
      
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          maxWidth: 900,
          padding: '0 60px',
        }}
      >
        {/* Company section */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            transform: `translateY(${interpolate(companySlide, [0, 1], [30, 0])}px)`,
          }}
        >
          <span
            style={{
              fontSize: 56,
              fontWeight: 600,
              color: '#94a3b8',
              opacity: atTextOpacity,
            }}
          >
            at
          </span>
          <span
            style={{
              fontSize: 80,
              fontWeight: 800,
              color: '#f8fafc',
              textShadow: '0 0 30px rgba(59, 130, 246, 0.4)',
              letterSpacing: '-0.02em',
            }}
          >
            {companyName}
          </span>
        </div>
        
        {/* Divider line */}
        <div
          style={{
            width: interpolate(hookEntrance, [0, 1], [0, 400]),
            height: 2,
            background: 'linear-gradient(90deg, transparent, #3b82f6, transparent)',
            opacity: hookEntrance,
          }}
        />
        
        {/* Context hook */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 500,
            color: '#e2e8f0',
            textAlign: 'center',
            lineHeight: 1.4,
            transform: `translateY(${interpolate(hookEntrance, [0, 1], [20, 0])}px)`,
            opacity: hookEntrance,
          }}
        >
          Let me show you something for your team
        </div>
      </div>
    </AbsoluteFill>
  );
};