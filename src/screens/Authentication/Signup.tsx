import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../utilities/colors.ts'
import TextComponent from '../../components/TextComponent.tsx'
import Input from '../../components/Input.tsx'
import { useNavigation } from '@react-navigation/native'
import { AuthNavigationProp } from '../../navigations/AuthStack.tsx'
import Button from '../../components/Button.tsx'
import AntDesign from '@react-native-vector-icons/ant-design'
import { validateSignup } from '../../utilities/validators.ts'
import { useAuth } from '../../context/AuthContext.tsx'

const Signup = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setpassword] = useState('')
  const [retypePassword, setretypePassword] = useState('')
  const [ispasswordShow, setIspasswordShow] = useState(true)
  const [isNextPasswordShow, setNextPasswordShow] = useState(true)


  const navigation = useNavigation<AuthNavigationProp>();
  const { signup } = useAuth();

  const onPressSignup = () => {

    const error = validateSignup(name, email, password, retypePassword);

    if (error) {
      Alert.alert('Signup Error', error);
      return;
    }

    const data = {
      name: name,
      email: email,
      password: password
    };
    signup(data);
    Alert.alert('Success', 'Signup successful! You can now log in.');
    navigation.navigate('Login');
  }


  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS == 'ios' ? 'padding' : undefined}
      >
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.content}>
            <TextComponent text={'Signup'} style={styles.heading} />
            <View style={styles.inputView}>

              <Input
                value={name}
                onChangeText={setName}
                placeholder={'Name'}
              />
              <Input
                value={email}
                onChangeText={setEmail}
                placeholder={'Enter your email'}
              />
              <Input
                value={password}
                onChangeText={setpassword}
                placeholder={'Create password'}
                secureTextEntry={ispasswordShow}
                rightIcon={
                  <TouchableOpacity style={styles.eyeStyle} onPress={() => setIspasswordShow(!ispasswordShow)}>
                    {ispasswordShow ?
                      <AntDesign name='eye' size={20} color={Colors.subHeading} /> :
                      <AntDesign name='eye-invisible' size={20} color={Colors.subHeading} />}
                  </TouchableOpacity>
                }
              />

              <Input
                value={retypePassword}
                onChangeText={setretypePassword}
                placeholder={'Re-Type password'}
                secureTextEntry={isNextPasswordShow}
                rightIcon={
                  <TouchableOpacity style={styles.eyeStyle} onPress={() => setNextPasswordShow(!isNextPasswordShow)}>
                    {isNextPasswordShow ?
                      <AntDesign name='eye' size={20} color={Colors.subHeading} /> :
                      <AntDesign name='eye-invisible' size={20} color={Colors.subHeading} />}
                  </TouchableOpacity>
                }
              />

            </View>
            <Button title={'Signup'} onPress={onPressSignup} />
            <View style={styles.bottomView}>
              <View style={styles.bottomrow}>
                <TextComponent style={styles.account} text={'Already have an account?'} />
                <Button onPress={() => navigation.navigate('Login')} title={'Go to Login'} style={styles.button} />
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default Signup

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
    marginTop: '10%',
    marginVertical: 5,
  },
  bottomrow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  register: {
    fontSize: 15,
    color: Colors.Green,
  },
  account: {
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
    marginVertical: 5,
    width: '100%',
  },
  heading: {
    fontSize: 24,
    color: Colors.BLACK,
    marginBottom: 20,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  logo: {
    height: 110,
    width: 210,
  },
  logoview: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center'
  },
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    paddingTop: 50,
  },
}) 
