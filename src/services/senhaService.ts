
import { getRandomBytesAsync } from 'expo-crypto';
import { pbkdf2Async } from '@noble/hashes/pbkdf2';
import { sha256 } from '@noble/hashes/sha256';
import {
  bytesToHex,
  hexToBytes,
  utf8ToBytes,
} from '@noble/hashes/utils';

const ITERACOES = 310000;
const TAMANHO_SALT = 16;
const TAMANHO_HASH = 32;

// Gera um hash seguro para a senha
export async function gerarHashSenha(
  senha: string
): Promise<string> {
  if (!senha) {
    throw new Error('A senha não pode estar vazia.');
  }

  const salt = await getRandomBytesAsync(TAMANHO_SALT);

  const hash = await pbkdf2Async(
    sha256,
    utf8ToBytes(senha),
    salt,
    {
      c: ITERACOES,
      dkLen: TAMANHO_HASH,
    }
  );

  return `pbkdf2-sha256$${ITERACOES}$${bytesToHex(salt)}$${bytesToHex(hash)}`;
}

// Verifica se a senha corresponde ao hash armazenado
export async function validarSenha(
  senha: string,
  hashArmazenado: string
): Promise<boolean> {
  try {
    const partes = hashArmazenado.split('$');

    if (partes.length !== 4 || partes[0] !== 'pbkdf2-sha256') {
      return false;
    }

    const iteracoes = Number(partes[1]);

    if (
      !Number.isInteger(iteracoes) ||
      iteracoes < 100000 ||
      iteracoes > 1000000
    ) {
      return false;
    }

    const salt = hexToBytes(partes[2]);
    const hashOriginal = hexToBytes(partes[3]);

    if (salt.length !== TAMANHO_SALT ||
        hashOriginal.length !== TAMANHO_HASH) {
      return false;
    }

    const hashCalculado = await pbkdf2Async(
      sha256,
      utf8ToBytes(senha),
      salt,
      {
        c: iteracoes,
        dkLen: TAMANHO_HASH,
      }
    );

    return bytesToHex(hashCalculado) === partes[3];
  } catch {
    return false;
  }
}
