// src/screens/ParacetamolDetailScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

type Props = {
  route: { params: { item: Product } };
  navigation: any;
};

const ParacetamolDetailScreen = ({ route, navigation }: Props) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, items } = useCart();
  const { item } = route.params;

  const cartItem = items.find((cartItem) => cartItem.product.id === item.id);
  const alreadyInCart = cartItem ? cartItem.quantity : 0;
  const maxQuantity = item.stock - alreadyInCart;

  const showStockAlert = () => {
    Alert.alert(
      'Estoque insuficiente',
      'Quantidade de produto não pode ser colocada.'
    );
  };

  const increaseQuantity = () => {
    if (maxQuantity <= 0) {
      showStockAlert();
      return;
    }
    setQuantity((prev) => {
      if (prev < maxQuantity) {
        return prev + 1;
      }
      showStockAlert();
      return prev;
    });
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleAddToCart = () => {
    if (maxQuantity <= 0 || quantity > maxQuantity) {
      showStockAlert();
      return;
    }
    addToCart(item, quantity);
  };

  const handleGoToCart = () => {
    navigation.navigate('Cart');
  };

  return (
    <View style={styles.container}>
      <Image source={item.image} style={styles.productImage} />

      <Text style={styles.productName}>{item.name}</Text>

      <Text style={styles.productDescription}>{item.description}</Text>

      <Text style={styles.stockText}>
        Estoque disponível: {maxQuantity < 0 ? 0 : maxQuantity}
      </Text>

      <View style={styles.quantityContainer}>
        <TouchableOpacity onPress={decreaseQuantity} style={styles.quantityButton}>
          <Text style={styles.quantityText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{quantity}</Text>
        <TouchableOpacity onPress={increaseQuantity} style={styles.quantityButton}>
          <Text style={styles.quantityText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.buyButton} onPress={handleGoToCart}>
        <Text style={styles.buyButtonText}>Verificar Carrinho</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
        <Text style={styles.addToCartText}>Adicionar ao Carrinho</Text>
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
  productImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  productDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  stockText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 20,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  quantityButton: {
    width: 40,
    height: 40,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginHorizontal: 10,
  },
  quantityText: {
    fontSize: 24,
    color: '#333',
  },
  quantity: {
    fontSize: 18,
    color: '#333',
  },
  buyButton: {
    backgroundColor: '#ff7f00',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  buyButtonText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  addToCartButton: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 10,
  },
  addToCartText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ParacetamolDetailScreen;
