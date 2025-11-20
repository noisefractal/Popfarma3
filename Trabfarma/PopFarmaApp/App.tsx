// App.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { RootStackParamList } from './src/types';
import { CartProvider } from './src/context/CartContext';
import { ProductProvider } from './src/context/ProductContext';
import { UserProvider } from './src/context/UserContext';

import LoginScreen from './src/screens/LoginScreen';
import CreateAccountScreen from './src/screens/CreateAccountScreen';
import HomeScreen from './src/screens/HomeScreen';
import DipironaDetailScreen from './src/screens/DipironaDetailScreen';
import SimeticonDetailScreen from './src/screens/SimeticonDetailScreen';
import ParacetamolDetailScreen from './src/screens/ParacetamolDetailScreen';
import ShampooDetailScreen from './src/screens/ShampooDetailScreen';
import CartScreen from './src/screens/CartScreen';
import AccountSettingsScreen from './src/screens/AccountSettingsScreen';
import SuperAdminScreen from './src/screens/SuperAdminScreen';
import ConfirmPurchaseScreen from './src/screens/ConfirmPurchaseScreen';
import DeliveryStatusScreen from './src/screens/DeliveryStatusScreen';


const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <UserProvider>
      <CartProvider>
        <ProductProvider>
          <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
              {/* LOGIN */}
              <Stack.Screen
                name="Login"
                component={LoginScreen}
                options={{ headerShown: false }}
              />

              {/* CRIAR CONTA */}
              <Stack.Screen
                name="CreateAccount"
                component={CreateAccountScreen}
                options={{ title: 'Criar Conta' }}
              />

              {/* HOME */}
              <Stack.Screen
                name="Home"
                component={HomeScreen}
              />

              {/* DETALHES DOS PRODUTOS */}
              <Stack.Screen
                name="DipironaDetail"
                component={DipironaDetailScreen}
                options={{ title: 'Dipirona 1g' }}
              />
              <Stack.Screen
                name="SimeticonDetail"
                component={SimeticonDetailScreen}
                options={{ title: 'Simeticon 125mg' }}
              />
              <Stack.Screen
                name="ParacetamolDetail"
                component={ParacetamolDetailScreen}
                options={{ title: 'Paracetamol 750mg' }}
              />
              <Stack.Screen
                name="ShampooDetail"
                component={ShampooDetailScreen}
                options={{ title: 'Cetoconazol 20mg/ml' }}
              />

              {/* CARRINHO */}
              <Stack.Screen
                name="Cart"
                component={CartScreen}
                options={{ title: 'Carrinho' }}
              />

              {/* CONFIRMAR COMPRA */}
              <Stack.Screen
                name="ConfirmPurchase"
                component={ConfirmPurchaseScreen}
                options={{ title: 'Confirmar Compra' }}
              />

              {/* STATUS DA ENTREGA */}
              <Stack.Screen
                name="DeliveryStatus"
                component={DeliveryStatusScreen}
                options={{ title: 'Status da Entrega' }}
              />

              {/* CONFIGURAÇÃO DE CONTA */}
              <Stack.Screen
                name="AccountSettings"
                component={AccountSettingsScreen}
                options={{ title: 'Configuração de Conta' }}
              />

              {/* SUPER ADMIN */}
              <Stack.Screen
                name="SuperAdmin"
                component={SuperAdminScreen}
                options={{ title: 'Super Admin' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </ProductProvider>
      </CartProvider>
    </UserProvider>
  );
}
