
import {
  buscarChavePorQRCode,
  listarChaves,
  listarChavesDisponiveis,
} from '../database/repositories/chaveRepository';

export async function consultarChavePorQRCode(
  codigo: string
) {
  if (!codigo.trim()) {
    throw new Error('Código QR inválido.');
  }

  const chave = await buscarChavePorQRCode(codigo.trim());

  if (!chave) {
    throw new Error('Nenhuma chave encontrada para este QR Code.');
  }

  return chave;
}

export async function consultarTodasAsChaves() {
  return await listarChaves();
}

export async function consultarChavesDisponiveis() {
  return await listarChavesDisponiveis();
}

