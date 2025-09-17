import { Card } from './Card';
import { Prestador } from './Prestador';

export class PrestadorCardAdapter {
  static toCard(prestador: Prestador): Card {
    return new Card(prestador.nome);
  }
}
