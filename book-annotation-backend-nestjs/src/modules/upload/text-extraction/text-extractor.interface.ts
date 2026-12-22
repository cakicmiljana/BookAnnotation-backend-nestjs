export interface ExtractedText {
  text: string;
  pages: number | null;
}

export interface TextExtractor {
  extract(fileContent: Buffer): Promise<ExtractedText>;
}
