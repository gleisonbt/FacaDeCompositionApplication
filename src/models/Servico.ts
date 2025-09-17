import type { Prestador } from './Prestador';

export class Servico {
  constructor(
    public id: number,
    public nome: string,
    public prestador: Prestador
  ) {}
}
