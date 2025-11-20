// src/types.ts
import { ImageSourcePropType } from 'react-native';

export type Product = {
  id: string;
  name: string;
  price: string; // ex: "R$ 9,99"
  image: ImageSourcePropType; // usado pelo <Image source={...} />
  description: string;
  stock: number;
  imageUrl?: string; // URL remota (ex: https://.../imagem.png)
};

export type User = {
  name: string;
  email: string;
  address: string;
  phone: string;
  cardNumber: string;
  cardName: string;
  cardExpiry: string;
  cardCvv: string;
};

export type RootStackParamList = {
  Login: undefined;
  CreateAccount: undefined;
  Home: undefined;

  Cart: undefined;
  AccountSettings: undefined;
  SuperAdmin: undefined;
  ConfirmPurchase: undefined;
  DeliveryStatus: undefined;

  DipironaDetail: { item: Product };
  SimeticonDetail: { item: Product };
  ParacetamolDetail: { item: Product };
  ShampooDetail: { item: Product };
};
