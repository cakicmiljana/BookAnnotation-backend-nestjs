import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSemanticSearch1796855841578 implements MigrationInterface {
  name = 'AddSemanticSearch1796855841578';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS vector`);

    await queryRunner.query(
      `CREATE TYPE "public"."indexing_status" AS ENUM('pending', 'ready', 'failed')`,
    );
    await queryRunner.query(
      `ALTER TABLE "editions" ADD "indexing_status" "public"."indexing_status" NOT NULL DEFAULT 'pending'`,
    );

    await queryRunner.query(
      `CREATE TABLE "passage_chunks" ("id" SERIAL NOT NULL, "edition_id" integer NOT NULL, "start_offset" integer NOT NULL, "end_offset" integer NOT NULL, "text" text NOT NULL, "embedding" vector(1024), CONSTRAINT "PK_passage_chunks" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "passage_chunks" ADD CONSTRAINT "FK_passage_chunks_edition" FOREIGN KEY ("edition_id") REFERENCES "editions"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    // Semantic search reads the chunks of one edition.
    await queryRunner.query(
      `CREATE INDEX "IDX_passage_chunks_edition" ON "passage_chunks" ("edition_id")`,
    );
    // Fast nearest-neighbour search by cosine distance (the <=> operator).
    await queryRunner.query(
      `CREATE INDEX "IDX_passage_chunks_embedding" ON "passage_chunks" USING hnsw ("embedding" vector_cosine_ops)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "passage_chunks"`);
    await queryRunner.query(
      `ALTER TABLE "editions" DROP COLUMN "indexing_status"`,
    );
    await queryRunner.query(`DROP TYPE "public"."indexing_status"`);
    // The vector extension stays installed; removing it is not needed to undo this migration.
  }
}
