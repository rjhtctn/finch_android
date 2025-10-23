import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';

const RootNavigator = () => {
  const { token, isLoading } = useAuth(); // AuthContext'ten state'i al

  // 1. Durum: Yükleniyor (Uygulama ilk açıldığında token kontrol ediliyor)
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // 2. Durum: Token var (Kullanıcı giriş yapmış) -> Ana Uygulamayı Göster
  if (token) {
    return <AppNavigator />;
  }

  // 3. Durum: Token yok (Kullanıcı giriş yapmamış) -> Giriş Ekranlarını Göster
  return <AuthNavigator />;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default RootNavigator;