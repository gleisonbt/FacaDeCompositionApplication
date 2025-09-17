import { Card } from './Card';

export interface ISearch {
  search(query: string): Promise<Card[]>;
}
