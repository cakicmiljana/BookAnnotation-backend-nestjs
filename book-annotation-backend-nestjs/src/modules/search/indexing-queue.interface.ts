export const INDEXING_QUEUE = 'INDEXING_QUEUE';

// Indexes editions in the background, so the caller does not wait
export interface IndexingQueue {
  enqueue(editionId: number): void;
}
