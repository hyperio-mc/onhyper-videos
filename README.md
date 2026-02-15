# OnHyper Video Templates

Programmatic video generation for personalized outreach using Remotion.

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd onhyper-videos
npm install
```

### Development

Start the Remotion Studio to preview compositions:

```bash
npm run dev
```

This opens a browser interface where you can:
- Preview all video compositions
- Scrub through frames
- Export individual frames
- Adjust props in real-time

## Rendering Videos

### Basic Render

Render with default props:

```bash
npx remotion render PersonalOutreach out/video.mp4
```

### Render with Custom Props

Pass custom props via CLI:

```bash
npx remotion render PersonalOutreach out/custom-video.mp4 \
  --props '{"prospectName":"John","companyName":"TechCorp","featureHighlight":"anthropic"}'
```

Or create a props file:

```bash
# Create props.json
echo '{
  "prospectName": "John",
  "companyName": "TechCorp",
  "featureHighlight": "anthropic"
}' > props.json

# Render with props file
npx remotion render PersonalOutreach out/custom-video.mp4 --props-file props.json
```

### Render Options

| Flag | Description |
|------|-------------|
| `--codec` | Video codec (h264, h265, vp8, vp9) - default: h264 |
| `--fps` | Frames per second - default: 30 |
| `--frames` | Frame range (e.g., 0-89 for first 3 seconds) |
| `--height` | Video height - default: 720 |
| `--width` | Video width - default: 1280 |
| `--quality` | JPEG quality (1-100) |

## Video Structure

The `PersonalOutreach` composition is structured as follows:

| Scene | Duration | Content |
|-------|----------|---------|
| Title | 0:00-0:03 | Animated "Hi {prospectName}" intro |
| Company | 0:03-0:08 | Company name + context hook |
| Feature | 0:08-0:20 | Code demo for selected LLM provider |
| CTA | 0:20-0:25 | "Try OnHyper.io free" call to action |
| Outro | 0:25-0:30 | Brand logo + tagline |

### Supported Feature Highlights

- `openai` - OpenAI Integration (green theme)
- `anthropic` - Anthropic Claude (beige theme)
- `openrouter` - OpenRouter (purple theme)
- `general` - Multi-LLM Platform (blue theme)

## Project Structure

```
onhyper-videos/
├── src/
│   ├── Composition.tsx      # Main video composition
│   ├── Root.tsx             # Remotion root (registers compositions)
│   ├── types.ts             # TypeScript interfaces and constants
│   ├── index.css            # Global styles
│   └── components/
│       ├── TitleScene.tsx    # Animated intro scene
│       ├── CompanyScene.tsx  # Company name scene
│       ├── FeatureShowcase.tsx # Code demo scene
│       ├── CTAScene.tsx      # Call to action scene
│       └── OutroScene.tsx    # Brand outro scene
├── out/                     # Rendered videos (gitignored)
├── remotion.config.ts       # Remotion configuration
└── package.json
```

## Adding New Scenes

### 1. Create the Scene Component

Create a new file in `src/components/`:

```tsx
// src/components/NewScene.tsx
import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

interface NewSceneProps {
  customText: string;
  startFrame: number;
  durationInFrames: number;
}

export const NewScene: React.FC<NewSceneProps> = ({
  customText,
  startFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  // Animation logic here
  const opacity = interpolate(localFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
      }}
    >
      <h1>{customText}</h1>
    </AbsoluteFill>
  );
};
```

### 2. Add to Composition

Edit `src/Composition.tsx` to include the new scene:

```tsx
import { NewScene } from './components/NewScene';

// Add inside the AbsoluteFill
<Sequence from={START_FRAME} durationInFrames={DURATION}>
  <NewScene
    customText={props.customText}
    startFrame={START_FRAME}
    durationInFrames={DURATION}
  />
</Sequence>
```

### 3. Extend Props (if needed)

Edit `src/types.ts`:

```typescript
export interface VideoProps {
  prospectName: string;
  companyName: string;
  featureHighlight: 'openai' | 'anthropic' | 'openrouter' | 'general';
  customText?: string; // New optional prop
}
```

### Animation Patterns

**Spring animations (smooth entrance):**
```tsx
const entrance = spring({
  frame: localFrame,
  fps,
  config: {
    damping: 100,
    stiffness: 150,
    mass: 0.7,
  },
});
```

**Linear interpolation (fade/slide):**
```tsx
const opacity = interpolate(localFrame, [0, 20], [0, 1], {
  extrapolateRight: 'clamp',
});
```

**Cyclical animation (pulse/breathe):**
```tsx
const pulse = Math.sin(frame * 0.15) * 0.3 + 0.7;
```

## AWS Lambda Deployment

For serverless rendering at scale, deploy to AWS Lambda using Remotion Lambda.

### 1. Install Lambda Package

```bash
npm install @remotion/lambda
```

### 2. Configure AWS Credentials

Set up AWS credentials with these permissions:
- S3 access for video storage
- Lambda execution role
- CloudWatch Logs

```bash
export AWS_ACCESS_KEY_ID=your-key
export AWS_SECRET_ACCESS_KEY=your-secret
export AWS_REGION=us-east-1
```

### 3. Deploy the Remotion Function

```typescript
// scripts/deploy-lambda.ts
import { deployFunction } from '@remotion/lambda';

const { functionName } = await deployFunction({
  region: 'us-east-1',
  timeoutInSeconds: 300,
  memorySizeInMb: 2048,
  createCloudWatchLogGroup: true,
});

console.log('Deployed function:', functionName);
```

### 4. Bundle and Deploy Site

```bash
# Bundle the project
npx remotion bundle

# Deploy to S3 (creates a serve URL)
npx remotion lambda sites create --site-name onhyper-videos
```

### 5. Render a Video

```typescript
import { renderMediaOnLambda } from '@remotion/lambda';

const result = await renderMediaOnLambda({
  region: 'us-east-1',
  functionName: 'your-function-name',
  serveUrl: 'your-s3-serve-url',
  composition: 'PersonalOutreach',
  inputProps: {
    prospectName: 'John',
    companyName: 'TechCorp',
    featureHighlight: 'openai',
  },
  codec: 'h264',
});

console.log('Video URL:', result.url);
```

### Cost Estimation

| Resolution | Duration | Est. Cost (Lambda + S3) |
|------------|----------|------------------------|
| 720p | 30s | ~$0.01 |
| 1080p | 30s | ~$0.02 |
| 4K | 30s | ~$0.05 |

## Customization

### Colors & Theming

Edit `src/types.ts` to modify feature highlight colors:

```typescript
export const FEATURE_CONFIGS = {
  openai: {
    color: '#10a37f', // OpenAI green
    // ...
  },
  // Add new providers
  custom: {
    title: 'Custom Integration',
    code: '// Your code here',
    color: '#ff6b6b', // Custom color
    logo: 'C',
  },
};
```

### Video Resolution

Edit `src/Root.tsx`:

```tsx
<Composition
  id="PersonalOutreach"
  component={VideoComposition}
  width={1920}  // HD width
  height={1080} // HD height
  fps={30}
  durationInFrames={TOTAL_DURATION}
/>
```

## Troubleshooting

### Chrome Download Issues

If Chrome download fails:
```bash
remotion browser download
```

### Slow Rendering

- Use `--concurrency` flag: `npx remotion render ... --concurrency 8`
- Lower resolution for previews
- Disable WebGL if not needed: `Config.setChromiumOptions({ disableWebSecurity: true })`

### TypeScript Errors

Run linting:
```bash
npm run lint
```

## Further Reading

- [Remotion Documentation](https://remotion.dev/docs/)
- [Animation API](https://remotion.dev/docs/interpolate)
- [Spring Animation](https://remotion.dev/docs/spring)
- [Lambda Deployment](https://remotion.dev/docs/lambda)
- [Video Rendering](https://remotion.dev/docs/cli/render)

---

Built with [Remotion](https://remotion.dev) for OnHyper personalized video outreach.