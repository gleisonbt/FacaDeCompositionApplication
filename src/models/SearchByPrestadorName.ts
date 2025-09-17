import { ISearch } from './ISearch';
import { Card } from './Card';
import { PrestadorRepository } from '../repositories/PrestadorRepository';
import { PrestadorCardAdapter } from './PrestadorCardAdapter';

export class SearchByPrestadorName implements ISearch {
  private repository = new PrestadorRepository();

  async search(query: string): Promise<Card[]> {
    const prestadores = await this.repository.findByPrestadorName(query);
  return prestadores.map(p => PrestadorCardAdapter.toCard(p));
  }
}
