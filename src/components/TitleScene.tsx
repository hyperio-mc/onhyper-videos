import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

interface TitleSceneProps {
  prospectName: string;
  startFrame: number;
  durationInFrames: number;
}

export const TitleScene: React.FC<TitleSceneProps> = ({
  prospectName,
  startFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Local frame relative to scene start
  const localFrame = frame - startFrame;
  
  // Greeting text animation
  const greetingOpacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  const greetingSlide = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.8,
    },
  });
  
  // Name animation - more dramatic entrance
  const nameEntrance = spring({
    frame: localFrame - 10,
    fps,
    config: {
      damping: 80,
      stiffness: 100,
      mass: 0.6,
    },
  });
  
  // Name scale with bounce effect
  const nameScale = interpolate(nameEntrance, [0, 1], [0.5, 1], {
    extrapolateRight: 'clamp',
  });
  
  // Fade out at end of scene
  const fadeOut = interpolate(localFrame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      {/* Decorative background circles */}
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
          top: '10%',
          right: '10%',
          transform: `scale(${interpolate(localFrame, [0, durationInFrames], [0.8, 1.2], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' })})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)',
          bottom: '15%',
          left: '5%',
        }}
      />
      
      {/* Main content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          transform: `translateY(${interpolate(greetingSlide, [0, 1], [50, 0])}px)`,
        }}
      >
        {/* Greeting */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#ffffff',
            opacity: greetingOpacity,
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
            letterSpacing: '-0.02em',
          }}
        >
          Hi,
        </div>
        
        {/* Prospect name */}
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            transform: `scale(${nameScale})`,
            opacity: nameEntrance,
            textShadow: '0 0 40px rgba(59, 130, 246, 0.5)',
            letterSpacing: '-0.02em',
          }}
        >
          {prospectName}
        </div>
      </div>
    </AbsoluteFill>
  );
};