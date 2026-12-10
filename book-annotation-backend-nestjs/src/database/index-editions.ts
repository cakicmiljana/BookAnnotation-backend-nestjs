/*
  Indexes editions for semantic search (`npm run index:editions`).
  By default only editions that are not ready (pending or failed).
  With `--all`, every edition again. This is useful after changing the chunking or embedding logic.
 */
import { NestFactory } from '@nestjs/core';
import { DataSource, Not } from 'typeorm';
import { AppModule } from '../app.module';
import { Edition } from '../models/edition';
import { IndexingStatus } from '../models/enums/indexing-status.enum';
import { PassageIndexingService } from '../modules/search/passage-indexing.service';

async function indexEditions(): Promise<void> {
  const indexAll = process.argv.includes('--all');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  try {
    const editions = await app
      .get(DataSource)
      .getRepository(Edition)
      .find({
        where: indexAll ? {} : { indexingStatus: Not(IndexingStatus.Ready) },
        order: { id: 'ASC' },
      });
    console.log(`Indexing ${editions.length} edition(s)`);

    const indexingService = app.get(PassageIndexingService);
    let failedCount = 0;
    for (const edition of editions) {
      const status = await indexingService.indexEdition(edition.id);
      console.log(`  edition ${edition.id}: ${status}`);
      if (status === IndexingStatus.Failed) {
        failedCount++;
      }
    }

    if (failedCount > 0) {
      console.error(`${failedCount} edition(s) failed, see the errors above`);
      process.exitCode = 1;
    }
  } finally {
    await app.close();
  }
}

indexEditions().catch((error: unknown) => {
  console.error('Indexing failed:', error);
  process.exitCode = 1;
});
