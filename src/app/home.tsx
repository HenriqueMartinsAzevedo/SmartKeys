
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function Home() {
  const { servidorId, nome, perfil } = useLocalSearchParams<{
    servidorId: string;
    nome: string;
    perfil: string;
  }>();

    function abrirLeitor() {
    router.push({
      pathname: '/QRcode',
      params: {
        servidorId,
        nome,
        perfil,
      },
    });
  }

  function abrirHistorico() {
  router.push({
    pathname: '/historico',
    params: {
      perfil,
    },
  });
}

function abrirQrCodes() {
  router.push('/qrcodes');
}

  function sair() {
    router.replace('/login');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topo}>
        <Text style={styles.logo}>SmartKeys</Text>
        <Text style={styles.instituicao}>
          IFPI - Campus Pedro II
        </Text>
      </View>

      <View style={styles.usuario}>
        <Text style={styles.boasVindas}>Bem-vindo(a)!</Text>
        <Text style={styles.nome}>
          {nome || 'Servidor'}
        </Text>
        <Text style={styles.perfil}>
          Perfil: {perfil === 'ti' ? 'Administrador de TI' : 'Servidor'}
        </Text>
      </View>

      <Text style={styles.titulo}>Menu principal</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={abrirLeitor}
      >
        <Text style={styles.cardTitulo}>Leitura de QR Code</Text>
        <Text style={styles.cardDescricao}>
          Realizar retirada ou devolução de chaves.
        </Text>
      </TouchableOpacity>

     <TouchableOpacity
  style={styles.card}
  onPress={abrirHistorico}
>
  <Text style={styles.cardTitulo}>
    Histórico de movimentações
  </Text>

  <Text style={styles.cardDescricao}>
    Consultar registros de retiradas e devoluções.
  </Text>
</TouchableOpacity>

{perfil === 'ti' && (
  <TouchableOpacity
    style={styles.card}
    onPress={abrirQrCodes}
  >
    <Text style={styles.cardTitulo}>
      Gerenciar QR Codes
    </Text>

    <Text style={styles.cardDescricao}>
      Visualizar os QR Codes das chaves cadastradas.
    </Text>
  </TouchableOpacity>
)}

<TouchableOpacity
  style={styles.botaoSair}
  onPress={sair}
>
  <Text style={styles.textoBotaoSair}>Sair do sistema</Text>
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
  topo: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2F9E41',
  },
  instituicao: {
    fontSize: 14,
    color: '#555555',
  },
  usuario: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    borderLeftWidth: 5,
    borderLeftColor: '#2F9E41',
  },
  boasVindas: {
    fontSize: 16,
    color: '#555555',
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 5,
  },
  perfil: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },
  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#222222',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2F9E41',
  },
  cardDescricao: {
    fontSize: 14,
    color: '#555555',
    marginTop: 8,
  },
  emBreve: {
    fontSize: 12,
    color: '#888888',
    marginTop: 10,
  },
  botaoSair: {
    backgroundColor: '#222222',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
   marginBottom: 20,
  },
  textoBotaoSair: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
