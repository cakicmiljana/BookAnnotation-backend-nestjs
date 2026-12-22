import { LlmProvider } from './llm-provider.interface';

// For local development and tests: no network, no API key.
// Always returns the same valid JSON. It contains the analysis fields
// and `answer`, so it serves both the analysis and the follow-up question.
const FAKE_REPLY = JSON.stringify({
  title: 'A sample analysis',
  interpretation:
    'This is a placeholder analysis from the fake language model. Set AI_PROVIDER to get a real one.',
  themes: ['sample theme', 'placeholder'],
  motifs: 'No real motifs: this answer is the same for every passage.',
  quote: 'The passage itself.',
  question: 'What would a real analysis say about this passage?',
  answer:
    'This is a placeholder answer from the fake language model. Set AI_PROVIDER to get a real one.',
});

export class FakeLlmProvider implements LlmProvider {
  complete(): Promise<string> {
    return Promise.resolve(FAKE_REPLY);
  }
}
