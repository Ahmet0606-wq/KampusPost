// components/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import CustomInput from './CustomInput'; // Önceki ödevden gelen bileşen
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

// Navigation prop tipi
type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

type Props = {
  navigation: LoginScreenNavigationProp;
};

const LoginScreen = ({ navigation }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSignInPressed = () => {
    // Şimdilik direkt Home ekranına yönlendiriyoruz
    console.log("Giriş yapılıyor:", email);
    navigation.navigate('Home');
  };

  const onSignUpPressed = () => {
    // Kayıt ekranına yönlendirme
    navigation.navigate('Register');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KampusPost Giriş</Text>
      
      <CustomInput 
        placeholder="E-posta" 
        value={email} 
        setValue={setEmail} 
      />
      
      <CustomInput 
        placeholder="Şifre" 
        value={password} 
        setValue={setPassword} 
        secureTextEntry={true} 
      />

      <View style={styles.buttonContainer}>
        <Button title="Giriş Yap" onPress={onSignInPressed} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Kayıt Ol" onPress={onSignUpPressed} color="gray" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  buttonContainer: {
    marginTop: 10,
  }
});

export default LoginScreen;