
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import LeitorQR from '../screens/LitorQR';
import { consultarChavePorQRCode } from '../services/chaveService';
import { realizarRetirada } from '../services/retiradaService';
import { realizarDevolucao } from '../services/devolucaoService';

interface ChaveEncontrada {
  id: number;
  numero: string;
  setor_laboratorio: string;
  qr_code: string;
  status: 'disponivel' | 'em_uso';
}

export default function QRcode() {
  const { servidorId, nome } = useLocalSearchParams<{
    servidorId: string;
    nome: string;
  }>();

  const [chave, setChave] = useState<ChaveEncontrada | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function processarCodigo(codigo: string) {
    try {
      setCarregando(true);

      const resultado = await consultarChavePorQRCode(codigo);

      setChave(resultado as ChaveEncontrada);
    } catch (erro) {
      Alert.alert(
        'QR Code não encontrado',
        erro instanceof Error
          ? erro.message
          : 'Não foi possível identificar a chave.'
      );
    } finally {
      setCarregando(false);
    }
  }

  async function registrarOperacao(tipo: 'retirada' | 'devolucao') {
    if (!chave || !servidorId) {
      Alert.alert('Erro', 'Não foi possível identificar a chave ou o servidor.');
      return;
    }

    try {
      setCarregando(true);

      const resultado =
        tipo === 'retirada'
          ? await realizarRetirada(
              chave.id,
              Number(servidorId),
              chave.qr_code
            )
          : await realizarDevolucao(
              chave.id,
              Number(servidorId),
              chave.qr_code
            );

      if (resultado.sucesso) {
        Alert.alert('Sucesso', resultado.mensagem);
        setChave(null);
      } else {
        Alert.alert('Atenção', resultado.mensagem);
      }
    } catch (erro) {
      Alert.alert(
        'Erro',
        erro instanceof Error
          ? erro.message
          : 'Não foi possível registrar a operação.'
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>SmartKeys</Text>

      <Text style={styles.subtitulo}>Leitura de QR Code</Text>

      <Text style={styles.usuario}>
        Servidor: {nome || 'Usuário'}
      </Text>

      {carregando && (
        <ActivityIndicator size="large" color="#2F9E41" />
      )}

      {!chave && !carregando && (
        <LeitorQR onCodigoLido={processarCodigo} />
      )}

      {chave && (
        <View style={styles.card}>
          <Text style={styles.nomeChave}>
            Chave {chave.numero}
          </Text>

          <Text style={styles.texto}>
            Setor: {chave.setor_laboratorio}
          </Text>

          <Text style={styles.texto}>
            Situação: {chave.status === 'disponivel'
              ? 'Disponível'
              : 'Em uso'}
          </Text>

          {chave.status === 'disponivel' ? (
            <Button
              title="Registrar retirada"
              color="#2F9E41"
              onPress={() => registrarOperacao('retirada')}
              disabled={carregando}
            />
          ) : (
            <Button
              title="Registrar devolução"
              color="#2F9E41"
              onPress={() => registrarOperacao('devolucao')}
              disabled={carregando}
            />
          )}

          <View style={styles.espaco} />

          <Button
            title="Cancelar"
            color="#777777"
            onPress={() => setChave(null)}
            disabled={carregando}
          />
        </View>
      )}

      <View style={styles.voltar}>
        <Button
          title="Voltar"
          color="#555555"
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2F9E41',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 20,
    textAlign: 'center',
    marginVertical: 10,
    color: '#222222',
  },
  usuario: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555555',
  },
  card: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#2F9E41',
    borderRadius: 12,
    gap: 15,
  },
  nomeChave: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2F9E41',
  },
  texto: {
    fontSize: 16,
    color: '#222222',
  },
  espaco: {
    height: 5,
  },
  voltar: {
    marginTop: 25,
  },
});
