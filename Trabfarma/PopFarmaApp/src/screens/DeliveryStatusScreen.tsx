// src/screens/DeliveryStatusScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

type DeliveryNavigationProp = StackNavigationProp<
  RootStackParamList,
  'DeliveryStatus'
>;

const generateRandomMinutes = () => {
  // 1 a 120 minutos (máx. 2 horas)
  return Math.floor(Math.random() * 120) + 1;
};

const DeliveryStatusScreen = () => {
  const navigation = useNavigation<DeliveryNavigationProp>();
  const [etaMinutes, setEtaMinutes] = useState<number>(generateRandomMinutes());

  useEffect(() => {
    // toda vez que a tela é montada, gera um tempo novo
    setEtaMinutes(generateRandomMinutes());
  }, []);

  const hours = Math.floor(etaMinutes / 60);
  const minutes = etaMinutes % 60;

  let etaText = '';
  if (hours > 0) {
    etaText += `${hours}h`;
  }
  if (minutes > 0) {
    etaText += (etaText ? ' ' : '') + `${minutes}min`;
  }
  if (!etaText) {
    etaText = '1min';
  }

  const handleContinueShopping = () => {
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Obrigado pela sua compra!</Text>

      <Text style={styles.subtitle}>
        O entregador está a caminho com sua compra.
      </Text>

      <View style={styles.card}>
        <Text style={styles.etaLabel}>Tempo estimado de entrega:</Text>
        <Text style={styles.etaValue}>{etaText}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleContinueShopping}
      >
        <Text style={styles.buttonText}>Continuar comprando</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    color: '#555',
  },
  card: {
    alignSelf: 'center',
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
    marginBottom: 30,
  },
  etaLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  etaValue: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  button: {
    alignSelf: 'center',
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 24,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default DeliveryStatusScreen;
