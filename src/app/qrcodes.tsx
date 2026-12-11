
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';

import QrCode from '../components/QrCode';
import { listarChaves } from '../database/repositories/chaveRepository';
import { Chave } from '../types/Chave';

export default function QrCodes() {
  const [chaves, setChaves] = useState<Chave[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarChaves() {
      try {
        const resultado = await listarChaves();
        setChaves(resultado as Chave[]);
      } catch (error) {
        console.error('Erro ao carregar chaves:', error);
        setErro('Não foi possível carregar as chaves cadastradas.');
      } finally {
        setCarregando(false);
      }
    }

    carregarChaves();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>QR Codes das Chaves</Text>

      <Text style={styles.descricao}>
        Códigos para identificação e leitura das chaves do IFPI.
      </Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#2F9E41" />
      ) : erro ? (
        <Text style={styles.mensagem}>{erro}</Text>
      ) : chaves.length === 0 ? (
        <Text style={styles.mensagem}>
          Nenhuma chave cadastrada no sistema.
        </Text>
      ) : (
        chaves.map((chave) => (
          <View key={chave.id ?? chave.qr_code} style={styles.cartao}>
            <QrCode
              identificador={chave.qr_code}
              numeroChave={chave.numero}
              setor={chave.setor_laboratorio}
            />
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
    alignItems: 'center',
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#2F9E41',
    marginTop: 25,
  },
  descricao: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },
  cartao: {
    width: '100%',
    marginBottom: 20,
  },
  mensagem: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    marginTop: 30,
  },
  botaoVoltar: {
    backgroundColor: '#222222',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
    marginBottom: 25,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
