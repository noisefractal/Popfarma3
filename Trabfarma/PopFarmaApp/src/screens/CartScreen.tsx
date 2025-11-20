// src/screens/CartScreen.tsx
import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { useCart } from '../context/CartContext';
import { RootStackParamList } from '../types';

type CartNavigationProp = StackNavigationProp<RootStackParamList, 'Cart'>;

const CartScreen = () => {
  const { items, clearCart } = useCart();
  const navigation = useNavigation<CartNavigationProp>();

  const hasItems = items.length > 0;

  const handleConfirmPurchase = () => {
    if (!hasItems) {
      return;
    }
    navigation.navigate('ConfirmPurchase');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carrinho</Text>

      {!hasItems ? (
        <Text style={styles.empty}>
          Você precisa adicionar algum produto para continuar.
        </Text>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.product.id}
            renderItem={({ item }) => (
              <View style={styles.itemRow}>
                <Image source={item.product.image} style={styles.image} />
                <View style={styles.info}>
                  <Text style={styles.name}>{item.product.name}</Text>
                  <Text style={styles.description}>
                    {item.product.description}
                  </Text>
                  <Text style={styles.quantity}>Quantidade: {item.quantity}</Text>
                  <Text style={styles.price}>{item.product.price}</Text>
                </View>
              </View>
            )}
          />

          <TouchableOpacity
            style={styles.confirmButton}
            onPress={handleConfirmPurchase}
          >
            <Text style={styles.confirmButtonText}>Confirmar Compra</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={clearCart}>
            <Text style={styles.clearButtonText}>Limpar carrinho</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  empty: {
    fontSize: 16,
    color: '#666',
  },
  itemRow: {
    flexDirection: 'row',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 10,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 12,
    color: '#666',
    marginVertical: 4,
  },
  quantity: {
    fontSize: 14,
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
  confirmButton: {
    marginTop: 10,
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
  clearButton: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#ff4444',
  },
  clearButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default CartScreen;
