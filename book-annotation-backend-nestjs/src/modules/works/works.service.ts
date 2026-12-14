import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository, SelectQueryBuilder } from 'typeorm';
import { GetWorkResponse } from '../../dtos/works/get-work.response';
import { GetWorksQueryDto } from '../../dtos/works/get-works-query.dto';
import { WorksPageResponse } from '../../dtos/works/works-page.response';
import { toWorkResponse } from '../../mappers/work.mapper';
import { EditionSort } from '../../models/enums/edition-sort.enum';
import { Work } from '../../models/work';
import { EditionsService } from '../editions/editions.service';

@Injectable()
export class WorksService {
  constructor(
    @InjectRepository(Work)
    private readonly worksRepository: Repository<Work>,
    private readonly editionsService: EditionsService,
  ) {}

  // One page of the works that have at least one edition the user can access.
  async findPage(
    userId: number,
    query: GetWorksQueryDto,
  ): Promise<WorksPageResponse> {
    const accessibleWorkIds =
      this.editionsService.accessibleWorkIdsQuery(userId);
    const worksQuery = this.worksRepository
      .createQueryBuilder('work')
      .where(`work.id IN (${accessibleWorkIds.getQuery()})`)
      .setParameters(accessibleWorkIds.getParameters());

    if (query.q) {
      worksQuery.andWhere(
        '(work.title ILIKE :search OR work.author ILIKE :search)',
        { search: `%${query.q}%` },
      );
    }
    this.applySort(worksQuery, query.sort);

    const [works, total] = await worksQuery
      .skip((query.page - 1) * query.pageSize)
      .take(query.pageSize)
      .getManyAndCount();

    const editionCounts = await this.editionsService.countAccessibleByWorks(
      userId,
      works.map((work) => work.id),
    );

    return {
      items: works.map((work) =>
        toWorkResponse(work, editionCounts.get(work.id) ?? 0),
      ),
      total,
      page: query.page,
      pageSize: query.pageSize,
      totalPages: Math.ceil(total / query.pageSize),
    };
  }

  async findOne(userId: number, workId: number): Promise<GetWorkResponse> {
    const work = await this.worksRepository.findOneBy({ id: workId });
    if (!work) {
      throw new NotFoundException(`Work ${workId} was not found`);
    }

    const editionCount = await this.editionsService.countAccessibleByWork(userId, workId);
    if (editionCount === 0) {
      throw new NotFoundException(`Work ${workId} was not found`);
    }

    return toWorkResponse(work, editionCount);
  }

  /**
   * Finds a work by title + author (ignoring letter case), or creates it.
   * Takes the upload's transaction manager, so a new work is rolled back if the upload fails.
   */
  async findOrCreate(
    manager: EntityManager,
    details: NewWorkDetails,
  ): Promise<Work> {
    const existingWork = await manager
      .createQueryBuilder(Work, 'work')
      .where('LOWER(work.title) = LOWER(:title)', { title: details.title })
      .andWhere('LOWER(work.author) = LOWER(:author)', {
        author: details.author,
      })
      .orderBy('work.id', 'ASC')
      .getOne();
    if (existingWork) {
      return existingWork;
    }

    const newWork = manager.create(Work, {
      title: details.title,
      author: details.author,
      description: details.description ?? null,
      country: details.country ?? null,
      publicationYear: details.publicationYear ?? null,
    });
    return manager.save(newWork);
  }

  private applySort(
    worksQuery: SelectQueryBuilder<Work>,
    sort: EditionSort,
  ): void {
    if (sort === EditionSort.Author) {
      worksQuery.orderBy('work.author', 'ASC');
    } else if (sort === EditionSort.Year) {
      worksQuery.orderBy('work.publicationYear', 'ASC', 'NULLS LAST');
    }
    worksQuery.addOrderBy('work.title', 'ASC').addOrderBy('work.id', 'ASC');
  }
}

export interface NewWorkDetails {
  title: string;
  author: string;
  description?: string;
  country?: string;
  publicationYear?: number;
}
