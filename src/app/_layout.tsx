
import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { View, Text, ActivityIndicator } from 'react-native';

import { inicializarBanco } from '../database';
import { listarServidores } from '../database/repositories/servidorRepository';
import { inserirDadosTeste } from '../database/seed';
import { gerarHashSenha } from '../services/senhaService';

export default function Layout() {
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function prepararBanco() {
      try {
        await inicializarBanco();

        const servidores = await listarServidores();

        if (servidores.length === 0) {
          const hashTeste = await gerarHashSenha(
            'IFPI2026@password'
          );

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

  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}

