
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { realizarLogin } from '../services/authService';

export default function Login() {
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  async function entrar() {
    setMensagem('');

    if (!matricula.trim() || !senha) {
      setMensagem('Preencha a matrícula e a senha.');
      return;
    }

    setCarregando(true);

    try {
      const resultado = await realizarLogin(matricula, senha);

      if (!resultado.sucesso || !resultado.servidor) {
        setMensagem(resultado.mensagem);
        return;
      }

      router.replace({
        pathname: '/home',
        params: {
          servidorId: String(resultado.servidor.id),
          nome: resultado.servidor.nome_completo,
          perfil: resultado.servidor.perfil,
        },
      });
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollConteudo}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.conteudo}>
          <Text style={styles.logo}>SmartKeys</Text>

          <Text style={styles.instituicao}>
            IFPI - Campus Pedro II
          </Text>

          <Text style={styles.titulo}>Acessar sistema</Text>

          <Text style={styles.label}>Matrícula</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite sua matrícula"
            value={matricula}
            onChangeText={setMatricula}
            keyboardType="numeric"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Senha</Text>

          <View style={styles.campoSenha}>
            <TextInput
              style={styles.inputSenha}
              placeholder="Digite sua senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="password"
            />

            <TouchableOpacity
              style={styles.botaoMostrar}
              onPress={() => setMostrarSenha(!mostrarSenha)}
            >
              <Text style={styles.textoMostrar}>
                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
              </Text>
            </TouchableOpacity>
          </View>

          {mensagem !== '' && (
            <Text style={styles.erro}>{mensagem}</Text>
          )}

          <TouchableOpacity
            style={styles.botao}
            onPress={entrar}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.textoBotao}>Entrar</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollConteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  conteudo: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2F9E41',
    textAlign: 'center',
  },
  instituicao: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 45,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333333',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  campoSenha: {
    height: 50,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  inputSenha: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    fontSize: 18,
    color: '#222222',
    textAlignVertical: 'center',
  },
  botaoMostrar: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textoMostrar: {
    color: '#2F9E41',
    fontWeight: '600',
  },
  botao: {
    height: 50,
    backgroundColor: '#2F9E41',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  erro: {
    color: '#D32F2F',
    marginBottom: 12,
    textAlign: 'center',
  },
});
