import React from 'react';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import Login from '../screens/Authentication/Login';
import Signup from '../screens/Authentication/Signup';


type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type AuthNavigationProp = NativeStackNavigationProp<AuthStackParamList>;


const Stack = createNativeStackNavigator<AuthStackParamList>();


const AuthStack = () => {
  const headerShown = { headerShown: false };
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} options={headerShown} />
      <Stack.Screen name="Signup" component={Signup} options={headerShown} />
    </Stack.Navigator>
  );
};

export default AuthStack;
