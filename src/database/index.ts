/*Para inicializar o banco de dados */
import { criarTabelas } from './schema';

export async function inicializarBanco() {
  await criarTabelas();
}
