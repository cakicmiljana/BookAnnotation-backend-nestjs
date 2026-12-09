import {
  EmbeddingProvider,
  EmbeddingPurpose,
} from './embedding-provider.interface';

const VOYAGE_EMBEDDINGS_URL = 'https://api.voyageai.com/v1/embeddings';
const REQUEST_TIMEOUT_MS = 30_000;
// Voyage accepts at most 1000 texts in one request.
export const VOYAGE_MAX_TEXTS_PER_REQUEST = 1000;

export interface VoyageOptions {
  apiKey: string;
  model: string;
  dimensions: number;
}

interface VoyageEmbeddingsResponse {
  data: { embedding: number[]; index: number }[];
}

export class VoyageEmbeddingProvider implements EmbeddingProvider {
  constructor(private readonly options: VoyageOptions) {}

  async embed(texts: string[], purpose: EmbeddingPurpose): Promise<number[][]> {
    if (texts.length === 0) {
      return [];
    }
    if (texts.length > VOYAGE_MAX_TEXTS_PER_REQUEST) {
      throw new Error(
        `Voyage accepts at most ${VOYAGE_MAX_TEXTS_PER_REQUEST} texts per request`,
      );
    }

    const response = await this.sendRequest(texts, purpose);
    if (!response.ok) {
      const details = await response.text();
      throw new Error(`Voyage returned ${response.status}: ${details}`);
    }

    const body = (await response.json()) as VoyageEmbeddingsResponse;
    // Voyage does not promise the order, so each vector is placed by its index.
    const vectors: number[][] = new Array<number[]>(texts.length);
    for (const item of body.data) {
      vectors[item.index] = item.embedding;
    }
    return vectors;
  }

  private async sendRequest(
    texts: string[],
    purpose: EmbeddingPurpose,
  ): Promise<Response> {
    try {
      return await fetch(VOYAGE_EMBEDDINGS_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.options.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input: texts,
          model: this.options.model,
          input_type: purpose,
          output_dimension: this.options.dimensions,
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (error) {
      // network failure or timeout; the message never contains the API key
      const reason = error instanceof Error ? error.message : String(error);
      throw new Error(`Voyage request failed: ${reason}`);
    }
  }
}
