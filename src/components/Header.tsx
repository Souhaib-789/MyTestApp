import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import TextComponent from './TextComponent';
import { Colors } from '../utilities/colors';
import {AntDesign} from '@react-native-vector-icons/ant-design';
import {MaterialIcons} from '@react-native-vector-icons/material-icons';


interface HeaderProps {
  back?: boolean;
  backPress?: () => void;
  bell?: boolean;
  menu?: boolean;
  rightIcon?: React.ReactNode;
  style?: object;
  title: string;
  titleStyle?: object;
}


const Header = ({ back, backPress, style, bell, menu, rightIcon, title, titleStyle }: HeaderProps) => {

  const navigation = useNavigation();

  return (
    <View
      style={[
        styles.container,
        {
          ...style,
          justifyContent: 'space-between',
        },
      ]}>
      <View style={{ width: '20%' }}>
        {back ? (
          <TouchableOpacity
            style={styles.backIcon}
            onPress={backPress ? backPress : () => navigation.goBack()}>
            <MaterialIcons
              name="arrow-back"
              size={20}
              color={Colors.BLACK}
            />
          </TouchableOpacity>
        ) : menu ? (
          <TouchableOpacity onPress={() => navigation?.dispatch(DrawerActions.openDrawer())}>
          </TouchableOpacity>
        )
          : null}
      </View>

      <View>
        <TextComponent
          text={title}
          numberOfLines={2}
          style={[
            styles.heading,
            {
              ...titleStyle,
            },
          ]}
        />
      </View>


      <View style={styles.view_b}>
        {bell && (
          <TouchableOpacity
          // onPress={() => navigation.navigate('Notifications')}
          >
            <AntDesign
              name={ "bell"}
              color={Colors.BLACK}
              size={20}
            />
          </TouchableOpacity>
        )}

        {rightIcon && rightIcon}
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 60,
    alignSelf: "center",

    // zIndex: 199,
    backgroundColor: Colors?.WHITE,
    // paddingHorizontal: 15,
  },
  logo: {
    width: 140,
    height: 20,
  },
  view_b: {
    width: '20%',
    alignItems: 'flex-end',
  },
  contactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  backIcon: {
    // borderWidth: 1,
    // borderColor: colors?.BORDER,
    // borderRadius: 10,
    // width: 30,
    // height: 30,
    // paddingLeft: 5,
  },
  callImg: {
    height: 20,
    width: 20,
  },
  videoImg: {
    height: 20,
    width: 20,
  },
  heading: {
    fontSize: 15,
    color: Colors?.BLACK
  },
  icon_image: {
    width: 20,
    height: 20,
    color: Colors.Green,
  },
  profile_image: {
    width: 40,
    height: 40,
    borderRadius: 50,
    marginRight: 10,
  },
});
