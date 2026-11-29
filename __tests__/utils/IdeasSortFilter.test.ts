import { IdeasSortKeywords } from '../../utils/client/IdeasSortFilter';

const idea = (uid: string, volume: number, index: number): IdeaKeyword => ({
   uid, keyword: uid, country: 'US', domain: 'example.com', competition: 'MEDIUM',
   competitionIndex: index, monthlySearchVolumes: {}, avgMonthlySearches: volume,
   added: 0, updated: 0, position: 0,
});

describe('IdeasSortKeywords', () => {
   const cases: [string, string[]][] = [
      ['vol_asc', ['low', 'first', 'second']],
      ['vol_desc', ['first', 'second', 'low']],
      ['competition_asc', ['first', 'second', 'low']],
      ['competition_desc', ['low', 'first', 'second']],
   ];
   test.each(cases)('%s preserves ties and does not mutate inputs', (sortBy, expected) => {
      const items = [idea('first', 100, 80), idea('low', 10, 20), idea('second', 100, 80)];
      const result = IdeasSortKeywords(items, sortBy);
      expect(result.map((item) => item.uid)).toEqual(expected);
      expect(items.map((item) => item.uid)).toEqual(['first', 'low', 'second']);
   });
});
