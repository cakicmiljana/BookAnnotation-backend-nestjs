import { Test, TestingModule } from '@nestjs/testing';
import { SearchQueryDto } from '../../dtos/search/search-query.dto';
import { SearchMode } from '../../models/enums/search-mode.enum';
import { SearchScope } from '../../models/enums/search-scope.enum';
import { EditionsService } from '../editions/editions.service';
import { SearchService } from './search.service';

// Passage 1 starts at 0, passage 2 at 30, passage 3 at 63.
const CONTENT =
  'In my younger years, Gatsby.\n\n' +
  'He smiled (a rare smile) at me.\n\n' +
  'GATSBY believed in the green light. Gatsby*';

const editionsService = {
  getContent: jest.fn(),
};

function exactQuery(q: string, scope = SearchScope.All): SearchQueryDto {
  return { q, mode: SearchMode.Exact, scope, limit: 20 };
}

describe('SearchService', () => {
  let service: SearchService;

  beforeEach(async () => {
    jest.clearAllMocks();
    editionsService.getContent.mockResolvedValue({ content: CONTENT });

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SearchService,
        { provide: EditionsService, useValue: editionsService },
      ],
    }).compile();

    service = module.get<SearchService>(SearchService);
  });

  describe('exact search', () => {
    it('ignores letter case', async () => {
      const result = await service.search(7, 1, exactQuery('gatsby'));

      expect(result.total).toBe(3);
      expect(result.results.map((item) => item.matchStart)).toEqual([
        21, 63, 99,
      ]);
    });

    it('returns absolute offsets of the match and its passage', async () => {
      const result = await service.search(7, 1, exactQuery('green light'));

      expect(result.results).toEqual([
        {
          offset: 63,
          endOffset: CONTENT.length,
          text: 'GATSBY believed in the green light. Gatsby*',
          matchStart: 86,
          matchEnd: 97,
        },
      ]);
      expect(CONTENT.slice(86, 97)).toBe('green light');
    });

    it('treats special characters as plain text', async () => {
      const brackets = await service.search(7, 1, exactQuery('(a rare'));
      const star = await service.search(7, 1, exactQuery('Gatsby*'));
      const dot = await service.search(7, 1, exactQuery('.'));

      expect(brackets.results.map((item) => item.matchStart)).toEqual([40]);
      expect(star.results.map((item) => item.matchStart)).toEqual([99]);
      // one dot ends each of the three sentences
      expect(dot.total).toBe(3);
    });

    it('searches only the first passage with the opening scope', async () => {
      const result = await service.search(
        7,
        1,
        exactQuery('gatsby', SearchScope.Opening),
      );

      expect(result.total).toBe(1);
      expect(result.results[0]).toMatchObject({ offset: 0, matchStart: 21 });
    });
  });
});
