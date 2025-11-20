// src/context/UserContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

type UserContextData = {
  user: User;
  updateUser: (changes: Partial<User>) => void;
  resetUser: () => void;
};

const defaultUser: User = {
  name: '',
  email: 'semuser@gmail.com',
  address: '',
  phone: '',
  cardNumber: '',
  cardName: '',
  cardExpiry: '',
  cardCvv: '',
};

const UserContext = createContext<UserContextData | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(defaultUser);

  const updateUser = (changes: Partial<User>) => {
    setUser((prev) => ({
      ...prev,
      ...changes,
    }));
  };

  const resetUser = () => {
    setUser(defaultUser);
  };

  return (
    <UserContext.Provider value={{ user, updateUser, resetUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser deve ser usado dentro de UserProvider');
  }
  return ctx;
};
