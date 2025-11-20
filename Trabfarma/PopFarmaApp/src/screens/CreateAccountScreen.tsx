// src/screens/CreateAccountScreen.tsx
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

const CreateAccountScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [loading, setLoading] = useState(false);
  const { updateUser } = useUser();

  const handleSignUp = async () => {
    if (!name || !email || !password || !confirm) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    if (password !== confirm) {
      Alert.alert('Erro', 'As senhas não conferem.');
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name }, // user_metadata.name
        },
      });

      if (error) {
        console.error('Erro no cadastro:', error);
        Alert.alert('Erro', error.message || 'Não foi possível criar a conta.');
        return;
      }

      // Dependendo das configurações do Supabase, pode exigir confirmação de e-mail.
      if (!data.user) {
        Alert.alert(
          'Atenção',
          'Conta criada, verifique seu e-mail se a confirmação estiver habilitada no Supabase.'
        );
      }

      // Atualiza contexto de usuário
      updateUser({
        email,
        name,
      });

      navigation.navigate('Home');
    } catch (e) {
      console.error('Erro inesperado no cadastro:', e);
      Alert.alert('Erro', 'Não foi possível criar a conta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/popfarma-logo.png')} style={styles.logo} />
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />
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
      <TextInput
        style={styles.input}
        placeholder="Confirmar senha"
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
      />

      {loading ? (
        <ActivityIndicator style={{ marginBottom: 12 }} />
      ) : (
        <Button title="Continuar" onPress={handleSignUp} />
      )}

      <Text style={styles.or}>ou</Text>
      <View style={styles.socialLogin}>
        <Button title="Facebook" onPress={() => {}} />
        <Button title="Email" onPress={() => {}} />
      </View>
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
  or: {
    textAlign: 'center',
    marginVertical: 10,
  },
  socialLogin: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});

export default CreateAccountScreen;
