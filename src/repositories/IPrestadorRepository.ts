import { Prestador } from '../models/Prestador';

export interface IPrestadorRepository {
	findByPrestadorName(nome: string): Promise<Prestador[]>;
	findByServiceName(serviceName: string): Promise<Prestador[]>;
}
