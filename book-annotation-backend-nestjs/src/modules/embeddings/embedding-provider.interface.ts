// Injection token: services ask for EMBEDDING_PROVIDER, not for a specific class
export const EMBEDDING_PROVIDER = 'EMBEDDING_PROVIDER';

// stored passages vs search prompts
export type EmbeddingPurpose = 'document' | 'query';

export interface EmbeddingProvider {
  // Returns one vector per text, in the same order as the texts
  embed(texts: string[], purpose: EmbeddingPurpose): Promise<number[][]>;
}
