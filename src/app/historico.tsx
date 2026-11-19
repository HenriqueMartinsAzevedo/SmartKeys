
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { buscarHistorico } from '../services/historicoService';

export default function Historico() {
  const { perfil } = useLocalSearchParams<{ perfil: string }>();

  const [dataInicial, setDataInicial] = useState('');
  const [dataFinal, setDataFinal] = useState('');
  const [movimentacoes, setMovimentacoes] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(false);

  async function consultar() {
    if (!dataInicial.trim() || !dataFinal.trim()) {
      Alert.alert('Atenção', 'Informe as duas datas.');
      return;
    }

    const converterData = (data: string) => {
      const partes = data.split('/');
      if (partes.length !== 3) return null;

      const [dia, mes, ano] = partes;
      if (!dia || !mes || !ano || ano.length !== 4) return null;

      const dataConvertida = new Date(
        Number(ano), Number(mes) - 1, Number(dia)
      );

      if (
        dataConvertida.getFullYear() !== Number(ano) ||
        dataConvertida.getMonth() !== Number(mes) - 1 ||
        dataConvertida.getDate() !== Number(dia)
      ) return null;

      return dataConvertida;
    };

    const inicio = converterData(dataInicial);
    const fim = converterData(dataFinal);

    if (!inicio || !fim || inicio > fim) {
      Alert.alert('Atenção', 'Informe datas válidas. A data inicial deve ser anterior à final.');
      return;
    }

    const formatoBanco = (data: Date, final: boolean) => {
      const ano = data.getFullYear();
      const mes = String(data.getMonth() + 1).padStart(2, '0');
      const dia = String(data.getDate()).padStart(2, '0');

      return final
        ? `${ano}-${mes}-${dia}T23:59:59.999`
        : `${ano}-${mes}-${dia}T00:00:00.000`;
    };

    setCarregando(true);

    try {
      const resultado = await buscarHistorico(
        formatoBanco(inicio, false),
        formatoBanco(fim, true)
      );

      if (resultado.sucesso) {
        setMovimentacoes(resultado.dados as any[]);
      } else {
        Alert.alert('Erro', resultado.mensagem);
      }
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível consultar o histórico.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Histórico de Movimentações</Text>

      <Text style={styles.label}>Data inicial</Text>
      <TextInput
        style={styles.input}
        placeholder="DD/MM/AAAA"
        value={dataInicial}
        onChangeText={setDataInicial}
      />

      <Text style={styles.label}>Data final</Text>
      <TextInput
        style={styles.input}
        placeholder="DD/MM/AAAA"
        value={dataFinal}
        onChangeText={setDataFinal}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={consultar}
        disabled={carregando}
      >
        {carregando
          ? <ActivityIndicator color="#FFFFFF" />
          : <Text style={styles.textoBotao}>Consultar histórico</Text>
        }
      </TouchableOpacity>

      <Text style={styles.subtitulo}>
        Resultados: {movimentacoes.length}
      </Text>

      {movimentacoes.length === 0 ? (
        <Text style={styles.vazio}>
          Nenhuma movimentação consultada.
        </Text>
      ) : (
        movimentacoes.map((item, index) => (
          <View style={styles.card} key={item.id ?? index}>
            <Text style={styles.cardTitulo}>
              Chave: {item.numero_chave}
            </Text>
            <Text style={styles.texto}>
              Setor: {item.setor_laboratorio}
            </Text>
            <Text style={styles.texto}>
              Operação: {item.tipo === 'retirada' ? 'Retirada' : 'Devolução'}
            </Text>
            <Text style={styles.texto}>
              Servidor: {item.servidor_executor}
            </Text>
            <Text style={styles.texto}>
              Matrícula: {item.matricula}
            </Text>
            <Text style={styles.texto}>
              Data: {item.data_hora}
            </Text>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => router.back()}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  titulo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#2F9E41',
    textAlign: 'center',
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 13,
    marginBottom: 18,
  },
  botao: {
    backgroundColor: '#2F9E41',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
  },
  vazio: {
    color: '#777777',
    textAlign: 'center',
    marginTop: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 12,
  },
  cardTitulo: {
    color: '#2F9E41',
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 8,
  },
  texto: {
    fontSize: 14,
    color: '#444444',
    marginBottom: 5,
  },
  botaoVoltar: {
    backgroundColor: '#222222',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
});
