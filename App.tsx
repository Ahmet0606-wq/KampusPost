// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Ekranların import edilmesi
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import HomeScreen from './components/HomeScreen';

// Stack Navigator için tip tanımlaması (TypeScript için önerilir)
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* Login Ekranı (Header'ı gizledim, daha şık durması için) */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />
        
        {/* Kayıt Ekranı */}
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ title: 'Kayıt Ol' }}
        />
        
        {/* Ana Ekran */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'KampusPost Akış', headerBackVisible: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;