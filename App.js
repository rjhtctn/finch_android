import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/contexts/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';
import { StatusBar } from 'expo-status-bar';


export default function App() {
  return (
    // 1. Adım: AuthProvider, tüm uygulamayı sarar.
    // Artık her ekran 'useAuth()' hook'unu kullanabilir.
    <AuthProvider>
      {/* 2. Adım: NavigationContainer, tüm navigasyonu sarar. */}
      <NavigationContainer>
        {/* 3. Adım: RootNavigator, token'a göre hangi ekranı göstereceğine karar verir. */}
        <RootNavigator />
      </NavigationContainer>
      
      <StatusBar style="auto" /> 
    </AuthProvider>
  );
}