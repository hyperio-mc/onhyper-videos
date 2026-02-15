import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { VideoProps, INTRO_DURATION, COMPANY_DURATION, FEATURE_DURATION, CTA_DURATION, FPS } from './types';
import { TitleScene } from './components/TitleScene';
import { CompanyScene } from './components/CompanyScene';
import { FeatureShowcase } from './components/FeatureShowcase';
import { CTAScene } from './components/CTAScene';
import { OutroScene } from './components/OutroScene';

// Default props for testing
const defaultProps: VideoProps = {
  prospectName: 'Sarah',
  companyName: 'Acme Corp',
  featureHighlight: 'openai',
};

// Main composition - accepts Record<string, unknown> for Remotion compatibility
export const VideoComposition: React.FC<Record<string, unknown>> = (props) => {
  // Cast props to VideoProps with defaults
  const videoProps: VideoProps = {
    prospectName: (props.prospectName as string) || defaultProps.prospectName,
    companyName: (props.companyName as string) || defaultProps.companyName,
    featureHighlight: (props.featureHighlight as VideoProps['featureHighlight']) || defaultProps.featureHighlight,
  };
  
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* Scene 1: Intro (0:00-0:03) */}
      <Sequence from={0} durationInFrames={INTRO_DURATION}>
        <TitleScene
          prospectName={videoProps.prospectName}
          startFrame={0}
          durationInFrames={INTRO_DURATION}
        />
      </Sequence>
      
      {/* Scene 2: Company (0:03-0:08) */}
      <Sequence from={INTRO_DURATION} durationInFrames={COMPANY_DURATION}>
        <CompanyScene
          companyName={videoProps.companyName}
          startFrame={INTRO_DURATION}
          durationInFrames={COMPANY_DURATION}
        />
      </Sequence>
      
      {/* Scene 3: Feature Showcase (0:08-0:20) */}
      <Sequence from={INTRO_DURATION + COMPANY_DURATION} durationInFrames={FEATURE_DURATION}>
        <FeatureShowcase
          featureHighlight={videoProps.featureHighlight}
          startFrame={INTRO_DURATION + COMPANY_DURATION}
          durationInFrames={FEATURE_DURATION}
        />
      </Sequence>
      
      {/* Scene 4: CTA (0:20-0:25) */}
      <Sequence from={INTRO_DURATION + COMPANY_DURATION + FEATURE_DURATION} durationInFrames={CTA_DURATION}>
        <CTAScene
          startFrame={INTRO_DURATION + COMPANY_DURATION + FEATURE_DURATION}
          durationInFrames={CTA_DURATION}
        />
      </Sequence>
      
      {/* Scene 5: Outro (0:25-0:30) */}
      <Sequence from={INTRO_DURATION + COMPANY_DURATION + FEATURE_DURATION + CTA_DURATION} durationInFrames={FPS * 5}>
        <OutroScene
          startFrame={INTRO_DURATION + COMPANY_DURATION + FEATURE_DURATION + CTA_DURATION}
          durationInFrames={FPS * 5}
        />
      </Sequence>
    </AbsoluteFill>
  );
};