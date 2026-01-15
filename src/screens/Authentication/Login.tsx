import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../utilities/colors.ts'
import TextComponent from '../../components/TextComponent.tsx'
import Button from '../../components/Button'
import { useNavigation } from '@react-navigation/native'
import { AuthNavigationProp } from '../../navigations/AuthStack.tsx'
import { Storage } from '../../utilities/asyncStorage.ts'
import Input from '../../components/Input.tsx'
import { AntDesign } from '@react-native-vector-icons/ant-design'
import { useAuth } from '../../context/AuthContext.tsx'
import { validateLogin } from '../../utilities/validators.ts'

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setpassword] = useState('')
  const [ispasswordShow, setIspasswordShow] = useState(true)

  const navigation = useNavigation<AuthNavigationProp>();
  const { login, allUsers } = useAuth();

  const onPressLogin = async () => {

    const error = validateLogin(email, password);

    if (error) {
      Alert.alert('Login Error', error);
      return;
    }

    const existingUser = allUsers.find(
      e => e.email.toLowerCase() === email.toLowerCase() && e.password === password
    );

    if (!existingUser) {
      Alert.alert('Login Error', 'Invalid email or password');
      return;
    }

    const data = {
      email: email,
      password: password
    };
    await Storage.set('@user', JSON.stringify(data));
    login(data);
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS == 'ios' ? 'padding' : undefined}
      >
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps={'handled'}>

          <View style={styles.content}>
            <TextComponent text={'Test App'} style={styles.heading} />
            <View style={styles.inputView}>

              <Input
                value={email}
                onChangeText={setEmail}
                placeholder={'Enter your email'}
              />
              <Input
                value={password}
                onChangeText={setpassword}
                placeholder={'Enter your password'}
                secureTextEntry={ispasswordShow}
                rightIcon={
                  <TouchableOpacity style={styles.eyeStyle} onPress={() => setIspasswordShow(!ispasswordShow)}>
                    {ispasswordShow ?
                      <AntDesign name='eye' size={20} color={Colors.subHeading} /> :
                      <AntDesign name='eye-invisible' size={20} color={Colors.subHeading} />}
                  </TouchableOpacity>
                }
              />
            </View>
            <Button style={styles.mt10} title={'Login'} onPress={onPressLogin} />
          </View>

        </ScrollView>

      </KeyboardAvoidingView>
      <View style={styles.bottomView}>
        <View style={styles.bottomrow}>
          <TextComponent style={styles.acount} text={'Don’t have an account?'} />
          <Button onPress={() => navigation.navigate('Signup')} title={'Signup Now'} style={styles.button} />
        </View>
      </View>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
  button: {
    width: 100,
    paddingVertical: 2,
    borderRadius: 8,
  },
  forgetview: {
    width: '40%',
    alignSelf: 'flex-end',
  },
  eyeIcon: {
    width: 25,
    height: 20,
  },
  eyeStyle: {
    width: 30,
  },
  bottomView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  bottomrow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  register: {
    fontSize: 15,
    color: Colors.Green,
  },
  acount: {
    fontSize: 15,
    color: Colors.Heading,
  },
  mt10: {
    marginTop: 10,
  },
  forgetPass: {
    fontSize: 14,
    color: Colors.subHeading,
    alignSelf: 'flex-end',
  },
  inputView: {
    marginVertical: 20,
    width: '100%',
  },
  heading: {
    fontSize: 24,
    color: Colors.BLACK,
    marginVertical: 10,
  },
  content: {
    alignItems: 'center',
    padding: 25,
    marginTop: 40,
  },
  logo: {
    height: 110,
    width: 210,
  },
  logoview: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center'
  },
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
}) 
