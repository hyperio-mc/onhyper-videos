import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { FEATURE_CONFIGS, VideoProps } from '../types';

interface FeatureShowcaseProps {
  featureHighlight: VideoProps['featureHighlight'];
  startFrame: number;
  durationInFrames: number;
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({
  featureHighlight,
  startFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const localFrame = frame - startFrame;
  const config = FEATURE_CONFIGS[featureHighlight];
  
  // Title animation
  const titleEntrance = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 100,
      stiffness: 150,
    },
  });
  
  // Code block animation - staggered lines
  const codeEntrance = spring({
    frame: localFrame - 20,
    fps,
    config: {
      damping: 90,
      stiffness: 100,
    },
  });
  
  // Code line reveals - typing effect
  const codeLines = config.code.split('\n');
  const totalChars = codeLines.join('\n').length;
  const charsRevealed = Math.floor(
    interpolate(codeEntrance, [0, 1], [0, totalChars], {
      extrapolateRight: 'clamp',
    })
  );
  
  // Cursor blink
  const cursorOpacity = Math.sin(frame * 0.3) * 0.5 + 0.5;
  
  // Fade in
  const fadeIn = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  // Fade out
  const fadeOut = interpolate(localFrame, [durationInFrames - 20, durationInFrames], [1, 0], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  
  // Render code with typing effect
  const renderedCode = () => {
    let chars = 0;
    return codeLines.map((line, idx) => {
      const lineStart = chars;
      chars += line.length + 1; // +1 for newline
      
      if (lineStart > charsRevealed) {
        return null;
      }
      
      const visibleChars = Math.max(0, Math.min(line.length, charsRevealed - lineStart));
      const visibleLine = line.slice(0, visibleChars);
      
      return (
        <div
          key={idx}
          style={{
            fontFamily: '"SF Mono", "Fira Code", monospace',
            fontSize: 24,
            lineHeight: 1.6,
            color: idx === 0 ? '#6ee7b7' : (line.includes('const') || line.includes('await') ? '#93c5fd' : '#fde68a'),
            whiteSpace: 'pre',
          }}
        >
          {visibleLine}
        </div>
      );
    });
  };
  
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #0f0f23 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 400,
          background: `radial-gradient(ellipse, ${config.color}20 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }}
      />
      
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 40,
          maxWidth: 1000,
          padding: '0 80px',
        }}
      >
        {/* Feature title */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            transform: `translateX(${interpolate(titleEntrance, [0, 1], [-50, 0])}px)`,
            opacity: titleEntrance,
          }}
        >
          {/* Logo circle */}
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: `linear-gradient(135deg, ${config.color} 0%, ${config.color}80 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 800,
              color: '#ffffff',
              boxShadow: `0 8px 32px ${config.color}40`,
            }}
          >
            {config.logo}
          </div>
          <span
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}
          >
            {config.title}
          </span>
        </div>
        
        {/* Code editor */}
        <div
          style={{
            background: '#1e1e1e',
            borderRadius: 16,
            padding: '32px 40px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
            border: '1px solid #333',
            width: '100%',
            maxWidth: 800,
            transform: `translateY(${interpolate(codeEntrance, [0, 1], [30, 0])}px) scale(${interpolate(codeEntrance, [0, 1], [0.95, 1])})`,
            opacity: codeEntrance,
          }}
        >
          {/* Editor header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 24,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27ca40' }} />
            <span style={{ marginLeft: 20, color: '#666', fontSize: 14, fontFamily: 'monospace' }}>
              index.ts
            </span>
          </div>
          
          {/* Code content */}
          <div style={{ position: 'relative' }}>
            {renderedCode()}
            {/* Cursor */}
            <span
              style={{
                display: 'inline-block',
                width: 2,
                height: 24,
                background: '#fff',
                opacity: cursorOpacity,
                marginLeft: 2,
                verticalAlign: 'middle',
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};