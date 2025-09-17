
import { ISearch } from './ISearch';
import { Card } from './Card';
import { PrestadorCardAdapter } from './PrestadorCardAdapter';
import { PrestadorRepository } from '../repositories/PrestadorRepository';

export class SearchByServiceName implements ISearch {
  private repository = new PrestadorRepository();

  async search(query: string): Promise<Card[]> {
    const prestadores = await this.repository.findByServiceName(query);
  return prestadores.map(p => PrestadorCardAdapter.toCard(p));
  }
}
