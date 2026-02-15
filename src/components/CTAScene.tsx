import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

interface CTASceneProps {
  startFrame: number;
  durationInFrames: number;
}

export const CTAScene: React.FC<CTASceneProps> = ({
  startFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const localFrame = frame - startFrame;
  
  // Main text entrance
  const textEntrance = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 100,
      stiffness: 150,
    },
  });
  
  // Button entrance with delay
  const buttonEntrance = spring({
    frame: localFrame - 15,
    fps,
    config: {
      damping: 80,
      stiffness: 200,
      mass: 0.6,
    },
  });
  
  // Button hover effect (pulsing glow)
  const pulseIntensity = Math.sin(frame * 0.15) * 0.3 + 0.7;
  const glowScale = Math.sin(frame * 0.1) * 0.05 + 1;
  
  // Arrow animation
  const arrowSlide = spring({
    frame: localFrame - 30,
    fps,
    config: {
      damping: 100,
      stiffness: 180,
    },
  });
  
  // Fade in
  const fadeIn = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  // Fade out
  const fadeOut = interpolate(localFrame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, ${0.1 * pulseIntensity}) 0%, transparent 50%)`,
        }}
      />
      
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 48,
        }}
      >
        {/* Main CTA text */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: '#f8fafc',
            textAlign: 'center',
            transform: `translateY(${interpolate(textEntrance, [0, 1], [30, 0])}px)`,
            opacity: textEntrance,
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
          }}
        >
          Try it free today
        </div>
        
        {/* CTA Button */}
        <div
          style={{
            position: 'relative',
            transform: `scale(${glowScale}) translateY(${interpolate(buttonEntrance, [0, 1], [40, 0])}px)`,
            opacity: buttonEntrance,
          }}
        >
          {/* Glow effect behind button */}
          <div
            style={{
              position: 'absolute',
              inset: -10,
              background: `radial-gradient(ellipse, rgba(59, 130, 246, ${0.5 * pulseIntensity}) 0%, transparent 70%)`,
              filter: 'blur(20px)',
              borderRadius: 32,
            }}
          />
          
          {/* Button */}
          <div
            style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              borderRadius: 24,
              padding: '24px 64px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)',
              border: '2px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <span
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              OnHyper.io
            </span>
            <span
              style={{
                fontSize: 36,
                color: '#ffffff',
                transform: `translateX(${interpolate(arrowSlide, [0, 1], [-10, 0])}px)`,
                opacity: arrowSlide,
              }}
            >
              →
            </span>
          </div>
        </div>
        
        {/* Subtext */}
        <div
          style={{
            fontSize: 28,
            color: '#94a3b8',
            marginTop: 16,
            opacity: interpolate(localFrame, [30, 45], [0, 1], {
              extrapolateRight: 'clamp',
              extrapolateLeft: 'clamp',
            }),
          }}
        >
          No credit card required
        </div>
      </div>
    </AbsoluteFill>
  );
};