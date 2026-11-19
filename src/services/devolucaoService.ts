import { devolverChave } from '../database/repositories/movimentacaoRepository';

export async function realizarDevolucao(
  chaveId: number,
  servidorId: number,
  qrLido: string
) {
  try {
    await devolverChave(chaveId, servidorId, qrLido);

    return {
      sucesso: true,
      mensagem: 'Devolução registrada com sucesso!',
    };
  } catch (erro) {
    return {
      sucesso: false,
      mensagem: erro instanceof Error
        ? erro.message
        : 'Erro ao registrar devolução.',
    };
  }
}
