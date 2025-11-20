// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  Text,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { supabase } from '../supabaseClient';
import { useUser } from '../context/UserContext';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const { updateUser } = useUser();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha email e senha.');
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data?.user) {
        console.error('Erro no login:', error);
        Alert.alert('Erro', 'E-mail ou senha incorretos.');
        return;
      }

      // Atualiza contexto do usuário
      updateUser({
        email: data.user.email ?? email,
        name: (data.user.user_metadata as any)?.name ?? '',
      });

      navigation.navigate('Home');
    } catch (e) {
      console.error('Erro inesperado no login:', e);
      Alert.alert('Erro', 'Não foi possível fazer login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/popfarma-logo.png')} style={styles.logo} />

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.forgotPassword} onPress={() => {}}>
        Esqueceu a senha? clique aqui
      </Text>

      {loading ? (
        <ActivityIndicator style={{ marginBottom: 12 }} />
      ) : (
        <Button title="Entrar" onPress={handleLogin} />
      )}

      <Text style={styles.or}>ou</Text>

      <Button
        title="Criar Conta"
        onPress={() => navigation.navigate('CreateAccount')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  logo: {
    alignSelf: 'center',
    width: 150,
    height: 150,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  forgotPassword: {
    textAlign: 'center',
    marginBottom: 20,
  },
  or: {
    textAlign: 'center',
    marginVertical: 10,
  },
});

export default LoginScreen;
