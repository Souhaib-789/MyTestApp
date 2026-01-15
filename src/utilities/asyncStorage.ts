import AsyncStorage from '@react-native-async-storage/async-storage';

export const Storage = {

  set: async (key: string, value: string): Promise<void | null> => {
    try {
      await AsyncStorage.setItem(key, value);
    }
    catch {
      return null;
    }
  },

  get: async (key: string): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return null;
    }
  },


  setToken: async (token: string): Promise<void | null> => {
    try {
      await AsyncStorage.setItem('@token', token);
    } catch {
      return null;
    }
  },

  getToken: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem('@token');
    } catch {
      return null;
    }
  },

  clearStorage: async (): Promise<void | null> => {
    try {
      await AsyncStorage.removeItem('@user');
      await AsyncStorage.removeItem('@token');
    } catch {
      return null;
    }
  },

  getStarted: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem('@getstarted');
    } catch {
      return null;
    }
  },
};
