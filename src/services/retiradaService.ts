import { retirarChave } from '../database/repositories/movimentacaoRepository';

export async function realizarRetirada(
  chaveId: number,
  servidorId: number,
  qrLido: string
) {
  try {
    await retirarChave(chaveId, servidorId, qrLido);

    return {
      sucesso: true,
      mensagem: 'Retirada registrada com sucesso!',
    };
  } catch (erro) {
    return {
      sucesso: false,
      mensagem: erro instanceof Error
        ? erro.message
        : 'Erro ao registrar retirada.',
    };
  }
}
