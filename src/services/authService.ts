<<<<<<< HEAD

import { buscarServidorPorMatricula } from '../database/repositories/servidorRepository';
import { validarSenha } from './senhaService';

interface DadosServidor {
  id: number;
  matricula: string;
  nome_completo: string;
  perfil: 'servidor' | 'ti';
}

interface ResultadoLogin {
  sucesso: boolean;
  mensagem: string;
  servidor: DadosServidor | null;
}

export async function realizarLogin(
  matricula: string,
  senha: string
): Promise<ResultadoLogin> {
  try {
    if (!matricula.trim() || !senha) {
      return {
        sucesso: false,
        mensagem: 'Informe a matrícula e a senha.',
        servidor: null,
      };
    }

    const servidor = await buscarServidorPorMatricula(
      matricula.trim()
    );

    if (!servidor || servidor.ativo !== 1) {
      return {
        sucesso: false,
        mensagem: 'Matrícula ou senha inválida.',
        servidor: null,
      };
    }

    const senhaValida = await validarSenha(
      senha,
      servidor.senha_hash
    );

    if (!senhaValida) {
      return {
        sucesso: false,
        mensagem: 'Matrícula ou senha inválida.',
        servidor: null,
      };
    }

    return {
      sucesso: true,
      mensagem: 'Login realizado com sucesso!',
      servidor: {
        id: servidor.id,
        matricula: servidor.matricula,
        nome_completo: servidor.nome_completo,
        perfil: servidor.perfil,
      },
    };
  } catch (erro) {
    console.error('Erro ao realizar login:', erro);

    return {
      sucesso: false,
      mensagem: 'Não foi possível realizar o login.',
      servidor: null,
    };
  }
}
=======
console.log("Hello World!");
>>>>>>> 816e277a47ba24e033e022e4c10f63eb77130df2
