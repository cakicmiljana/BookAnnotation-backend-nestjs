import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { Edition } from './edition';

// Must match EMBEDDING_DIMENSIONS in the environment
export const EMBEDDING_VECTOR_SIZE = 1024;

// A piece of an edition's text with its embedding, used by semantic search
@Entity('passage_chunks')
export class PassageChunk {
  @PrimaryGeneratedColumn()
  id: number;

  @Index('IDX_passage_chunks_edition')
  @Column({ type: 'int' })
  editionId: number;

  @ManyToOne(() => Edition, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ foreignKeyConstraintName: 'FK_passage_chunks_edition' })
  edition: Edition;

  @Column({ type: 'int' })
  startOffset: number;

  @Column({ type: 'int' })
  endOffset: number;

  @Column({ type: 'text' })
  text: string;

  // null until the edition is indexed. The HNSW index is created in the
  // migration; TypeORM cannot describe it, so it must leave it alone.
  @Index('IDX_passage_chunks_embedding', { synchronize: false })
  @Column({
    type: 'vector',
    length: EMBEDDING_VECTOR_SIZE,
    nullable: true,
    select: false,
  })
  embedding: number[] | null;
}
