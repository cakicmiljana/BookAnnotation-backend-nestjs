export interface PassageContext {
  title: string;
  author: string;
  language: string;
  passage: string;
}

// The user message for an analysis: what the passage is and where it comes from.
export function buildAnalysisMessage(context: PassageContext): string {
  return [
    `Book: ${context.title}`,
    `Author: ${context.author}`,
    `Edition language: ${context.language}`,
    `<passage>\n${context.passage}\n</passage>`,
  ].join('\n');
}

// The user message for a follow-up: the passage, the earlier analysis, the new question.
export function buildFollowUpMessage(
  context: PassageContext,
  previousInterpretation: string,
  question: string,
): string {
  return [
    buildAnalysisMessage(context),
    `<previous_analysis>\n${previousInterpretation}\n</previous_analysis>`,
    `<question>\n${question}\n</question>`,
  ].join('\n\n');
}
