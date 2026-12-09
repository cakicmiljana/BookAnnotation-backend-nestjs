import { EmbeddingProvider } from './embedding-provider.interface';

// For local development and tests: no network, no API key.
// Each word adds 1 to one position of the vector, so texts that share
// words get similar vectors. It does not understand meaning.
export class FakeEmbeddingProvider implements EmbeddingProvider {
  constructor(private readonly dimensions: number) {}

  embed(texts: string[]): Promise<number[][]> {
    return Promise.resolve(texts.map((text) => this.toVector(text)));
  }

  private toVector(text: string): number[] {
    const vector = new Array<number>(this.dimensions).fill(0);
    const words = text.toLowerCase().match(/\p{L}+/gu) ?? [];
    for (const word of words) {
      vector[this.positionOf(word)] += 1;
    }
    return this.toUnitLength(vector);
  }

  // The same word always lands on the same position.
  private positionOf(word: string): number {
    let hash = 0;
    for (let i = 0; i < word.length; i++) {
      hash = (hash * 31 + word.charCodeAt(i)) % this.dimensions;
    }
    return hash;
  }

  // Cosine distance is undefined for an all-zero vector,
  // so a text without words gets a fixed vector instead.
  private toUnitLength(vector: number[]): number[] {
    const length = Math.sqrt(
      vector.reduce((sum, value) => sum + value * value, 0),
    );
    if (length === 0) {
      vector[0] = 1;
      return vector;
    }
    return vector.map((value) => value / length);
  }
}
