import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Button from '../../components/Button';
import Header from '../../components/Header';
import { Colors } from '../../utilities/colors';
import { Storage } from '../../utilities/asyncStorage';
import { useAuth } from '../../context/AuthContext';
import TextComponent from '../../components/TextComponent';
const Home = () => {


  const { logout, allUsers, user } = useAuth();

  const currentUser = allUsers.find(u => u.email === user?.email);

  // console.log('All registered users:', allUsers);
  // console.log('Curr user:', user);


  return (
    <View style={{ flex: 1, padding: 15, backgroundColor: Colors.WHITE }}>
      <Header title={'Home'} bell />

      <TextComponent text="Welcome" style={{ marginTop: 20, fontSize: 20, fontWeight: 'bold' }} />

      <TextComponent text={currentUser?.name ?? ''} style={{ marginTop: 20 }} />
      <TextComponent text={currentUser?.email ?? ''} />

      <Button
        title="Logout"
        onPress={async () => {
          Storage.clearStorage();
          logout();
        }}
        style={{ width: '80%', alignSelf: 'center', marginTop: 130 }} />

    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});
