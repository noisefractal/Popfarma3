// src/screens/SuperAdminScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';

const SuperAdminScreen = () => {
  const { products, loading, error, updateProduct, createProduct } = useProducts();

  // estados para criação de novo produto
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newStock, setNewStock] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  const handleChangeStock = (id: string, text: string) => {
    const value = parseInt(text, 10);
    if (Number.isNaN(value) || value < 0) {
      Alert.alert('Erro', 'Estoque deve ser um número inteiro positivo.');
      return;
    }
    updateProduct(id, { stock: value });
  };

  const handleChangePrice = (id: string, text: string) => {
    updateProduct(id, { price: text });
  };

  const handleChangeImageUrl = (id: string, text: string) => {
    const url = text.trim();
    updateProduct(id, { imageUrl: url || undefined });
  };

  const handleCreateProduct = async () => {
    const stockNumber = parseInt(newStock || '0', 10);

    await createProduct({
      name: newName.trim(),
      price: newPrice.trim(),
      description: newDescription.trim(),
      stock: Number.isNaN(stockNumber) || stockNumber < 0 ? 0 : stockNumber,
      imageUrl: newImageUrl.trim() || undefined,
    });

    // limpa campos após tentar criar
    setNewName('');
    setNewPrice('');
    setNewDescription('');
    setNewStock('');
    setNewImageUrl('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Super Admin</Text>

      {loading && <Text style={styles.infoText}>Carregando produtos...</Text>}
      {error && (
        <Text style={styles.errorText}>Erro ao carregar produtos: {error}</Text>
      )}

      <Text style={styles.sectionTitle}>Produtos existentes</Text>

      {products.map((product: Product) => (
        <View key={product.id} style={styles.productCard}>
          <Text style={styles.productId}>ID: {product.id}</Text>

          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            defaultValue={product.name}
            onEndEditing={(e) =>
              updateProduct(product.id, { name: e.nativeEvent.text })
            }
          />

          <Text style={styles.label}>Preço</Text>
          <TextInput
            style={styles.input}
            defaultValue={product.price}
            onEndEditing={(e) => handleChangePrice(product.id, e.nativeEvent.text)}
          />

          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.multilineInput]}
            defaultValue={product.description}
            multiline
            onEndEditing={(e) =>
              updateProduct(product.id, { description: e.nativeEvent.text })
            }
          />

          <Text style={styles.label}>Estoque</Text>
          <TextInput
            style={styles.input}
            defaultValue={String(product.stock)}
            keyboardType="numeric"
            onEndEditing={(e) => handleChangeStock(product.id, e.nativeEvent.text)}
          />

          <Text style={styles.label}>URL da imagem</Text>
          <TextInput
            style={styles.input}
            defaultValue={product.imageUrl || ''}
            onEndEditing={(e) => handleChangeImageUrl(product.id, e.nativeEvent.text)}
            placeholder="https://exemplo.com/imagem.png"
            autoCapitalize="none"
          />
        </View>
      ))}

      <Text style={styles.sectionTitle}>Adicionar novo produto</Text>

      <View style={styles.productCard}>
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          value={newName}
          onChangeText={setNewName}
          placeholder="Nome do produto"
        />

        <Text style={styles.label}>Preço</Text>
        <TextInput
          style={styles.input}
          value={newPrice}
          onChangeText={setNewPrice}
          placeholder="Ex: R$ 9,99"
        />

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          value={newDescription}
          onChangeText={setNewDescription}
          multiline
          placeholder="Descrição do produto"
        />

        <Text style={styles.label}>Estoque</Text>
        <TextInput
          style={styles.input}
          value={newStock}
          onChangeText={setNewStock}
          keyboardType="numeric"
          placeholder="Quantidade em estoque"
        />

        <Text style={styles.label}>URL da imagem</Text>
        <TextInput
          style={styles.input}
          value={newImageUrl}
          onChangeText={setNewImageUrl}
          placeholder="https://exemplo.com/imagem.png"
          autoCapitalize="none"
        />

        <TouchableOpacity style={styles.addButton} onPress={handleCreateProduct}>
          <Text style={styles.addButtonText}>Adicionar Produto</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  infoText: {
    color: '#555',
    marginBottom: 8,
  },
  errorText: {
    color: '#c00',
    marginBottom: 8,
  },
  productCard: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fafafa',
  },
  productId: {
    fontSize: 10,
    color: '#999',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginTop: 4,
  },
  multilineInput: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  addButton: {
    marginTop: 12,
    backgroundColor: '#28a745',
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});

export default SuperAdminScreen;
