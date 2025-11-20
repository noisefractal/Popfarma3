// src/screens/AccountSettingsScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Button,
} from 'react-native';
import { useUser } from '../context/UserContext';

const AccountSettingsScreen = () => {
  const { user, updateUser } = useUser();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email || 'semuser@gmail.com');
  const [address, setAddress] = useState(user.address);
  const [phone, setPhone] = useState(user.phone);
  const [cardNumber, setCardNumber] = useState(user.cardNumber);
  const [cardName, setCardName] = useState(user.cardName);
  const [cardExpiry, setCardExpiry] = useState(user.cardExpiry);
  const [cardCvv, setCardCvv] = useState(user.cardCvv);

  // Se o user for atualizado em outro lugar, sincroniza os campos
  useEffect(() => {
    setName(user.name);
    setEmail(user.email || 'semuser@gmail.com');
    setAddress(user.address);
    setPhone(user.phone);
    setCardNumber(user.cardNumber);
    setCardName(user.cardName);
    setCardExpiry(user.cardExpiry);
    setCardCvv(user.cardCvv);
  }, [user]);

  const handleSave = () => {
    const normalizedEmail = email.trim() || 'semuser@gmail.com';

    updateUser({
      name: name.trim(),
      email: normalizedEmail,
      address: address.trim(),
      phone: phone.trim(),
      cardNumber: cardNumber.trim(),
      cardName: cardName.trim(),
      cardExpiry: cardExpiry.trim(),
      cardCvv: cardCvv.trim(),
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Dados Pessoais</Text>

      <Text style={styles.label}>Nome de usuário</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Seu nome"
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="seuemail@gmail.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Endereço</Text>
      <TextInput
        style={styles.input}
        value={address}
        onChangeText={setAddress}
        placeholder="Rua, número, bairro, cidade"
      />

      <Text style={styles.label}>Telefone</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholder="(00) 00000-0000"
        keyboardType="phone-pad"
      />

      <Text style={styles.sectionTitle}>Cartão</Text>

      <Text style={styles.label}>Número do cartão</Text>
      <TextInput
        style={styles.input}
        value={cardNumber}
        onChangeText={setCardNumber}
        placeholder="0000 0000 0000 0000"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Nome impresso no cartão</Text>
      <TextInput
        style={styles.input}
        value={cardName}
        onChangeText={setCardName}
        placeholder="Nome completo"
      />

      <View style={styles.row}>
        <View style={[styles.rowItem, { marginRight: 8 }]}>
          <Text style={styles.label}>Validade</Text>
          <TextInput
            style={styles.input}
            value={cardExpiry}
            onChangeText={setCardExpiry}
            placeholder="MM/AA"
          />
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.label}>CVV</Text>
          <TextInput
            style={styles.input}
            value={cardCvv}
            onChangeText={setCardCvv}
            placeholder="123"
            keyboardType="numeric"
            secureTextEntry
          />
        </View>
      </View>

      <View style={styles.saveButtonContainer}>
        <Button title="Salvar alterações" onPress={handleSave} />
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
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
  },
  rowItem: {
    flex: 1,
  },
  saveButtonContainer: {
    marginTop: 20,
  },
});

export default AccountSettingsScreen;
