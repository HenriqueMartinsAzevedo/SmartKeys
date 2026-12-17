
import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { View, Text, ActivityIndicator } from 'react-native';

import { inicializarBanco } from '../database';
import { getDatabase } from '../database/connection';
import { inserirDadosTeste } from '../database/seed';
import { gerarHashSenha } from '../services/senhaService';

export default function Layout() {
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function prepararBanco() {
      try {
        await inicializarBanco();

        const db = await getDatabase();

        const resultado = await db.getFirstAsync<{ total: number }>(
          'SELECT COUNT(*) AS total FROM servidores'
        );

        // Insere as contas de teste somente se o banco estiver vazio.
        if (!resultado || resultado.total === 0) {
          const hashTeste = await gerarHashSenha('12345678');
          await inserirDadosTeste(hashTeste);
        }
      } catch (error) {
        console.error('Erro ao inicializar banco:', error);
        setErro('Não foi possível inicializar o banco de dados.');
      } finally {
        setCarregando(false);
      }
    }

    prepararBanco();
  }, []);

  if (carregando) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <ActivityIndicator size="large" color="#2F9E41" />
        <Text>Inicializando o SmartKeys...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}>
        <Text>{erro}</Text>
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
