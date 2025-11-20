// src/screens/HomeScreen.tsx
import React, { useLayoutEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Product } from '../types';
import { useProducts } from '../context/ProductContext';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { products, loading, error } = useProducts();
  const [menuVisible, setMenuVisible] = useState(false);
  const [search, setSearch] = useState('');

  // Header com menu hamburguer + título PopFarma
  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: '',
      headerLeft: () => (
        <View style={styles.headerLeftContainer}>
          <TouchableOpacity
            style={styles.headerMenuButton}
            onPress={() => setMenuVisible(true)}
          >
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
          </TouchableOpacity>
          <Text style={styles.headerTitleText}>PopFarma</Text>
        </View>
      ),
    });
  }, [navigation]);

  const goToDetails = (item: Product) => {
    const name = (item.name || '').toLowerCase();

    if (name.includes('dipirona')) {
      navigation.navigate('DipironaDetail', { item });
    } else if (name.includes('simeticon')) {
      navigation.navigate('SimeticonDetail', { item });
    } else if (name.includes('paracetamol')) {
      navigation.navigate('ParacetamolDetail', { item });
    } else if (name.includes('cetoconazol')) {
      navigation.navigate('ShampooDetail', { item });
    } else {
      // no futuro dá pra mandar pra uma tela genérica de detalhes
    }
  };

  const handleGoToAccountSettings = () => {
    setMenuVisible(false);
    navigation.navigate('AccountSettings');
  };

  const handleGoToCart = () => {
    setMenuVisible(false);
    navigation.navigate('Cart');
  };

  const handleGoToSuperAdmin = () => {
    setMenuVisible(false);
    navigation.navigate('SuperAdmin');
  };

  const handleLogout = () => {
    setMenuVisible(false);
    navigation.navigate('Login');
  };

  const closeMenu = () => {
    setMenuVisible(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* MENU TOPO */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={closeMenu}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.menuSheet}>
            <Text style={styles.menuTitle}>Menu</Text>

            <TouchableOpacity style={styles.menuItem} onPress={handleGoToAccountSettings}>
              <Text style={styles.menuItemText}>Configuração de Conta</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handleGoToCart}>
              <Text style={styles.menuItemText}>Carrinho</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handleGoToSuperAdmin}>
              <Text style={styles.menuItemText}>Super Admin</Text>
            </TouchableOpacity>

            <View style={styles.logoutContainer}>
              <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutButtonText}>Sair da Conta</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Pressable style={styles.modalBackground} onPress={closeMenu} />
        </View>
      </Modal>

      {/* Logo */}
      <Image source={require('../assets/popfarma-logo.png')} style={styles.logo} />

      {/* Barra de pesquisa */}
      <TextInput
        style={styles.searchBar}
        placeholder="Procurar..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Conteúdo: carregando / erro / vazio / lista */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text>Carregando produtos...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>Erro ao carregar produtos.</Text>
          <Text style={styles.errorTextSecundary}>{error}</Text>
        </View>
      ) : filteredProducts.length === 0 ? (
        <View style={styles.center}>
          <Text>Nenhum produto encontrado.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => goToDetails(item)}
              style={styles.productItem}
            >
              <Image source={item.image} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.productList}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },

  // HEADER
  headerLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerMenuButton: {
    padding: 6,
    justifyContent: 'center',
  },
  menuLine: {
    width: 18,
    height: 2,
    backgroundColor: '#000',
    marginVertical: 1.5,
    borderRadius: 1,
  },
  headerTitleText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },

  // MODAL / MENU
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  menuSheet: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    width: '100%',
    minHeight: '40%',
  },
  modalBackground: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  menuItem: {
    paddingVertical: 12,
  },
  menuItemText: {
    fontSize: 16,
  },
  logoutContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: '#ff4444',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 24,
    minWidth: '60%',
  },
  logoutButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },

  // RESTO DA TELA
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10,
    alignSelf: 'center',
  },
  searchBar: {
    width: '100%',
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  productList: {
    width: '100%',
    paddingHorizontal: 10,
  },
  productItem: {
    width: '100%',
    marginBottom: 30,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#eee',
    padding: 10,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  productImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: '#c00',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  errorTextSecundary: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});

export default HomeScreen;
