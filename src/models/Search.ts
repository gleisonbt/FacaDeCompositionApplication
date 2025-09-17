import { ISearch } from './ISearch';
import { Card } from './Card';
import { SearchByPrestadorName } from './SearchByPrestadorName';
import { SearchByServiceName } from './SearchByServiceName';

export class Search implements ISearch {
  private searchers: ISearch[];

  constructor() {
    this.searchers = [
      new SearchByPrestadorName(),
      new SearchByServiceName()
    ];
  }

  async search(query: string): Promise<Card[]> {
    const results = await Promise.all(this.searchers.map(searcher => searcher.search(query)));
    return results.flat();
  }
}
