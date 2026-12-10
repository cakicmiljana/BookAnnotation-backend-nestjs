import { Injectable, Logger } from '@nestjs/common';
import { IndexingQueue } from './indexing-queue.interface';
import { PassageIndexingService } from './passage-indexing.service';

// Keeps waiting editions in memory and indexes them one at a time.
// The list is lost when the app stops; `npm run index:editions` catches up.
@Injectable()
export class InProcessIndexingQueue implements IndexingQueue {
  private readonly logger = new Logger(InProcessIndexingQueue.name);
  private readonly waitingEditionIds: number[] = [];
  private isRunning = false;

  constructor(
    private readonly passageIndexingService: PassageIndexingService,
  ) {}

  enqueue(editionId: number): void {
    if (this.waitingEditionIds.includes(editionId)) {
      return;
    }
    this.waitingEditionIds.push(editionId);
    // not awaited, the caller continues right away
    void this.processWaitingEditions();
  }

  private async processWaitingEditions(): Promise<void> {
    if (this.isRunning) {
      return;
    }
    this.isRunning = true;

    let editionId = this.waitingEditionIds.shift();
    while (editionId !== undefined) {
      try {
        await this.passageIndexingService.indexEdition(editionId);
      } catch (error) {
        // indexEdition handles its own errors, this catches e.g. a lost database connection
        const reason = error instanceof Error ? error.message : String(error);
        this.logger.error(`Indexing edition ${editionId} failed: ${reason}`);
      }
      editionId = this.waitingEditionIds.shift();
    }

    this.isRunning = false;
  }
}
