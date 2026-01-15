import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Storage } from '../utilities/asyncStorage';

type User = {
  email: string;
  name?: string;
  password?: string;
};

type AuthContextType = {
  user: User | null;
  allUsers: User[];
  isLoggedIn: boolean;
  login: (userData: User) => void;
  signup: (userData: User) => void;
  configAllUsers: (users: User[]) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);

  const login = (userData: User) => {
    setUser(userData);
  };

  const signup = async (userData: User) => {
    setAllUsers(prevUsers => [...prevUsers, userData]);
    await Storage.set('@allUsers', JSON.stringify([...allUsers, userData]));
  }

  const configAllUsers = (users: User[]) => {
    setAllUsers(users);
  }

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        allUsers,
        isLoggedIn: !!user,
        configAllUsers,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};
