import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import { Text} from 'react-native';
import {Colors} from '../utilities/colors.ts';
import Home from '../screens/Home/Home.tsx';
import AntDesign from '@react-native-vector-icons/ant-design';

type BottomTabParamList = {
  Home: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();


const BottomTab = ({navigation}: any) => {
  const headerShown = {headerShown: false};
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let icon;
          if (route?.name == 'Home') {
            icon = <AntDesign name={'home'} color={Colors.Green} size={20} />
          }
          return icon;
        },
        tabBarActiveTintColor: Colors.Green,
        tabBarInactiveTintColor: Colors.BLACK,
        tabBarStyle: {
          backgroundColor: Colors.WHITE,
          height: 50,
          justifyContent: 'space-between',
        },
        tabBarLabel: ({focused, color}) => {
          return (
            <Text
              style={{
                bottom: 3,
                fontSize: 12,
                color: Colors.BLACK,
              }}>
              {route?.name}
            </Text>
          );
        },
      })}>
      <Tab.Screen name="Home" component={Home} options={headerShown} />
    </Tab.Navigator>
  );
};

export default BottomTab;
