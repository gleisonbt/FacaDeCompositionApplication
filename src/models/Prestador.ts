import type { Servico } from './Servico';

export class Prestador {
  constructor(
    public id: number,
    public nome: string,
    public cnpj: string,
    public endereco: string,
    public servicos: Servico[] = []
  ) {}
}
