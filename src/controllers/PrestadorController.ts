
import { Search } from '../models/Search';
import { Card } from '../models/Card';

export class PrestadorController {
  private searcher: Search;

  constructor() {
    this.searcher = new Search();
  }

  async search(query: string): Promise<Card[]> {
    return this.searcher.search(query);
  }
}
