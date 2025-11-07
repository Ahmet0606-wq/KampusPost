// KampusPost/components/LoginScreen.tsx
import React, { useState } from 'react';
import { SafeAreaView, Text, Button, StyleSheet, View } from 'react-native';
// 6. ADIM: Yeniden kullanılabilir bileşeni içe aktar
import CustomInput from './CustomInput'; 

const LoginScreen = () => {
  // 5. ADIM: State değişkenlerini tanımla
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 7. ADIM: Buton tıklamasıyla çalışacak fonksiyon
  const handleLogin = () => {
    // console.log() ile girilen e-posta ve şifreyi konsola yazdır
    console.log('--- KONSOL ÇIKTISI (7. Adım) ---');
    console.log('E-posta:', email); 
    console.log('Şifre:', password);
    console.log('---------------------------------');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>

      <View style={styles.inputContainer}>
        
        {/* 6. ADIM: CustomInput bileşeni ile E-posta kutusu */}
        <CustomInput
          placeholder="E-posta"
          keyboardType="email-address"
          onChangeText={setEmail}
          value={email}
        />

        {/* 6. ADIM: CustomInput bileşeni ile Şifre kutusu */}
        <CustomInput
          placeholder="Şifre"
          secureTextEntry
          onChangeText={setPassword}
          value={password}
        />

        {/* 5. ADIM: Giriş Yap Butonu */}
        <Button
          title="Giriş Yap"
          onPress={handleLogin} // Buton, handleLogin fonksiyonunu çağırır
          color="#007bff" // Butona renk katmak için (isteğe bağlı)
        />
      </View>
    </SafeAreaView>
  );
};

// KampusPost/components/LoginScreen.tsx içindeki styles objesi
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // Dikeyde ortalama
    alignItems: 'center',    // Yatayda ortalama
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  inputContainer: {
    width: '100%', 
    maxWidth: 350, 
    // BURADAN TÜM position, zIndex veya overlay stillerini SİLİN.
  },
  // CustomInput kendi içinde stillendirildiği için burada başka bir şey olmamalı.
});
export default LoginScreen;