// Video props for personalized outreach videos

export interface VideoProps {
  prospectName: string;
  companyName: string;
  featureHighlight: 'openai' | 'anthropic' | 'openrouter' | 'general';
}

// Feature configurations for each highlight type
export const FEATURE_CONFIGS = {
  openai: {
    title: 'OpenAI Integration',
    code: `import { OpenAI } from 'onhyper';

const response = await hyper.openai.chat({
  model: 'gpt-4',
  messages: [{ role: 'user', content: prompt }]
});`,
    color: '#10a37f',
    logo: 'O',
  },
  anthropic: {
    title: 'Anthropic Claude',
    code: `import { Anthropic } from 'onhyper';

const response = await hyper.anthropic.messages.create({
  model: 'claude-3-opus',
  max_tokens: 1024,
  messages: [{ role: 'user', content: prompt }]
});`,
    color: '#d4a574',
    logo: 'A',
  },
  openrouter: {
    title: 'OpenRouter',
    code: `import { OpenRouter } from 'onhyper';

const response = await hyper.openrouter.chat({
  model: 'anthropic/claude-3-opus',
  messages: [{ role: 'user', content: prompt }]
});`,
    color: '#6366f1',
    logo: 'R',
  },
  general: {
    title: 'Multi-LLM Platform',
    code: `// Switch between providers seamlessly
const response = await hyper.chat({
  provider: 'auto', // Best available
  messages: [{ role: 'user', content: prompt }]
});`,
    color: '#3b82f6',
    logo: 'H',
  },
} as const;

// Animation timing constants
export const FPS = 30;
export const INTRO_DURATION = 3 * FPS;      // 0:00-0:03
export const COMPANY_DURATION = 5 * FPS;    // 0:03-0:08
export const FEATURE_DURATION = 12 * FPS;   // 0:08-0:20
export const CTA_DURATION = 5 * FPS;        // 0:20-0:25
export const OUTRO_DURATION = 5 * FPS;      // 0:25-0:30

export const TOTAL_DURATION = INTRO_DURATION + COMPANY_DURATION + FEATURE_DURATION + CTA_DURATION + OUTRO_DURATION;