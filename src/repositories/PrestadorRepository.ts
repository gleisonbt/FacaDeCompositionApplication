import { IPrestadorRepository } from './IPrestadorRepository';
import { Prestador } from '../models/Prestador';
import { db } from '../database';

export class PrestadorRepository implements IPrestadorRepository {
  async findByPrestadorName(nome: string): Promise<Prestador[]> {
    const [rows] = await db.promise().query(
      'SELECT * FROM Prestador WHERE nome LIKE ?',
      [`%${nome}%`]
    );
    return Array.isArray(rows)
      ? rows.map((row: any) => new Prestador(row.id, row.nome, row.cnpj, row.endereco))
      : [];
  }

  async findByServiceName(serviceName: string): Promise<Prestador[]> {
    const [rows] = await db.promise().query(
      `SELECT p.* FROM Prestador p
        JOIN Servico s ON s.prestador_id = p.id
        WHERE s.nome LIKE ?`,
      [`%${serviceName}%`]
    );
    return Array.isArray(rows)
      ? rows.map((row: any) => new Prestador(row.id, row.nome, row.cnpj, row.endereco))
      : [];
  }
}
