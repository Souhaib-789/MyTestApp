import { NavigationContainer } from '@react-navigation/native';
import React, { useEffect } from 'react';
import AppStack from './AppStack';
import AuthStack from './AuthStack';
import { Storage } from '../utilities/asyncStorage';
import { useAuth } from '../context/AuthContext';

const AppNavigation = () => {

  const { isLoggedIn, login, logout , configAllUsers} = useAuth();

  const isAuthentication = async () => {

    let user_data = await Storage.get('@user');
    let users_data = await Storage.get('@allUsers');
    configAllUsers(users_data ? JSON.parse(users_data) : []);

    // console.log('---------/----------', user_data, users_data);
    if (user_data != null) {
      const userdata = JSON.parse(user_data);
        login(userdata);
    } else {
      logout();
    }
  };

  useEffect(() => {
    isAuthentication();
  }, []);

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <AppStack />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};

export default AppNavigation;
