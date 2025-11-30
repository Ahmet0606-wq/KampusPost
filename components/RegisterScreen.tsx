// components/RegisterScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import CustomInput from './CustomInput';

const RegisterScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');

  const onRegisterPressed = () => {
    // Şifre kontrolü
    if (password !== passwordRepeat) {
      Alert.alert('Hata', 'Şifreler uyuşmuyor!');
      return;
    }

    if (password === '' || email === '') {
        Alert.alert('Uyarı', 'Lütfen tüm alanları doldurun.');
        return;
    }

    // Başarılı durum
    console.log("Kayıt başarılı. Email:", email);
    Alert.alert('Başarılı', 'Kayıt işlemi tamamlandı (Simülasyon)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hesap Oluştur</Text>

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

      <CustomInput 
        placeholder="Şifre Tekrar" 
        value={passwordRepeat} 
        setValue={setPasswordRepeat} 
        secureTextEntry={true} 
      />

      <View style={styles.buttonContainer}>
        <Button title="Kayıt Ol" onPress={onRegisterPressed} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 10,
  }
});

export default RegisterScreen;