import { consultarHistorico } from '../database/repositories/movimentacaoRepository';

export async function buscarHistorico(
  dataInicial: string,
  dataFinal: string
) {
  try {
    const movimentacoes = await consultarHistorico(
      dataInicial,
      dataFinal
    );

    return {
      sucesso: true,
      dados: movimentacoes,
      mensagem: 'Histórico consultado com sucesso!',
    };
  } catch (erro) {
    return {
      sucesso: false,
      dados: [],
      mensagem: erro instanceof Error
        ? erro.message
        : 'Erro ao consultar histórico.',
    };
  }
}
