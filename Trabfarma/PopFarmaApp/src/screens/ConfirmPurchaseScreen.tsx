// src/screens/ConfirmPurchaseScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { RootStackParamList } from '../types';

type ConfirmNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ConfirmPurchase'
>;

const ConfirmPurchaseScreen = () => {
  const { items, clearCart } = useCart();
  const { user } = useUser();
  const navigation = useNavigation<ConfirmNavigationProp>();

  const hasItems = items.length > 0;

  const handleFinish = () => {
    if (!hasItems) {
      return;
    }
    // limpa o carrinho e vai para a tela de status da entrega
    clearCart();
    navigation.navigate('DeliveryStatus');
  };

  if (!hasItems) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>
          Você precisa adicionar algum produto para continuar.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirmar Compra</Text>

      <Text style={styles.sectionTitle}>Resumo do Pedido</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              {item.product.name} x {item.quantity}
            </Text>
            <Text style={styles.itemPrice}>{item.product.price}</Text>
          </View>
        )}
      />

      <Text style={styles.sectionTitle}>Dados de Entrega</Text>
      <Text style={styles.infoText}>
        Nome: {user.name || 'Não informado'}
      </Text>
      <Text style={styles.infoText}>E-mail: {user.email}</Text>
      <Text style={styles.infoText}>
        Endereço: {user.address || 'Não informado'}
      </Text>
      <Text style={styles.infoText}>
        Telefone: {user.phone || 'Não informado'}
      </Text>

      <TouchableOpacity style={styles.confirmButton} onPress={handleFinish}>
        <Text style={styles.confirmButtonText}>Finalizar Compra</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  empty: {
    fontSize: 16,
    color: '#666',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemName: {
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 4,
  },
  confirmButton: {
    marginTop: 20,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#28a745',
  },
  confirmButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ConfirmPurchaseScreen;
