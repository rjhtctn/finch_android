import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useAuth } from '../../contexts/AuthContext'; // Auth hook'umuzu import edelim

const HomeScreen = () => {
  // Artık 'user' nesnesini çekmiyoruz, sadece 'logout' fonksiyonunu alıyoruz
  const { logout } = useAuth(); 

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ana Sayfa (Feed)</Text>
      
      {/* 'user' nesnesi olmadığı için hoş geldin mesajını kaldırdık. 
        Gelecekte ihtiyaç duyarsak, bu ekranda /api/users/me gibi bir 
        istek atıp (ayrı bir userApi.js dosyasından) kullanıcıyı çekebiliriz.
        Şimdilik basit tutuyoruz.
      */}
      <Text style={styles.welcome}>Giriş yapıldı.</Text>

      <Button title="Çıkış Yap" onPress={logout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  welcome: {
    fontSize: 18,
    marginVertical: 10,
  },
});

export default HomeScreen;