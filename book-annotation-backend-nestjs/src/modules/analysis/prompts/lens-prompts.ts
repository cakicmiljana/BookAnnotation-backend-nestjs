import { AnalysisLens } from '../../../models/enums/analysis-lens.enum';

export interface LensPrompt {
  // the question the reader asks, as shown in the UI
  readerQuestion: string;
  // what to focus on, and how to fill the shared answer fields
  instructions: string;
}

// A Record makes the compiler require an entry for every lens.
export const LENS_PROMPTS: Record<AnalysisLens, LensPrompt> = {
  [AnalysisLens.Summary]: {
    readerQuestion: 'What happens here?',
    instructions: `Explain the passage in plain words: who is involved, what happens, and why it matters at this point.
- interpretation: a clear retelling, simpler than the original, without interpreting hidden meanings.
- themes: the key points of the passage.
- motifs: details worth remembering for later in the book.`,
  },

  [AnalysisLens.Meaning]: {
    readerQuestion: 'What does it mean?',
    instructions: `Explain what lies beneath the surface: what the passage suggests beyond its literal events, and why the author might have written it this way.
- interpretation: your reading of the deeper meaning, supported by the text.
- themes: the ideas the passage points to.
- motifs: images, objects or phrases in the passage that may return and carry meaning.`,
  },

  [AnalysisLens.Characters]: {
    readerQuestion: 'What does it say about the characters?',
    instructions: `Explain what the passage reveals about the people in it: their motives, feelings, and relationships, including what they do not say.
- interpretation: what we learn about each character who matters here.
- themes: the character traits or relationship dynamics shown.
- motifs: gestures, habits or details tied to a character that are worth watching.`,
  },

  [AnalysisLens.Themes]: {
    readerQuestion: 'What are the big ideas?',
    instructions: `Explain the larger ideas the passage touches and how they connect to the book as a whole, without revealing later events.
- interpretation: how the passage expresses these ideas.
- themes: the big ideas, as short labels.
- motifs: concrete images or objects in the passage that carry these ideas.`,
  },

  [AnalysisLens.Style]: {
    readerQuestion: 'How is it written?',
    instructions: `Explain how the passage is written: word choice, imagery, symbols, tone, sentence rhythm, and point of view, and what effect each choice has on the reader.
- interpretation: the most important techniques and their effect.
- themes: the techniques used, as short labels.
- motifs: recurring images, sounds or patterns of language in the passage.`,
  },
};
