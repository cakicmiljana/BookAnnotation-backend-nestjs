import { AnalysisLens } from '../../models/enums/analysis-lens.enum';

export class AnalyzedPassage {
  startOffset: number;
  endOffset: number;
  text: string;
}

export class PassageAnalysisResponse {
  lens: AnalysisLens;
  title: string;
  interpretation: string;
  // 2-5 short labels, shown as chips
  themes: string[];
  // "Motifs to follow"
  motifs: string;
  // a short evidence quote from the passage
  quote: string;
  // "A question for your reading"
  question: string;
  passage: AnalyzedPassage;
}
