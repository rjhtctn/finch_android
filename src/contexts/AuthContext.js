import React, { createContext, useState, useContext, useEffect } from 'react';
import * as authStorage from '../services/authStorage';
import * as authApi from '../api/authApi';

// 1. Context'i oluştur
const AuthContext = createContext(null);

// 2. Provider (Sağlayıcı) Bileşeni
const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 

  // Uygulama ilk yüklendiğinde (bir kez) çalışır
  useEffect(() => {
    // Cihaz hafızasındaki token'ı kontrol et
    const restoreUserSession = async () => {
      try {
        const storedToken = await authStorage.getToken();
        
        if (storedToken) {
          // Token'ı bulduk, state'e yerleştir
          setToken(storedToken);
        }
      } catch (error) {
        console.log("Oturum yenileme hatası:", error);
        setToken(null);
      } finally {
        // Kontrol bitti, yüklenme ekranını kaldır
        setIsLoading(false);
      }
    };

    restoreUserSession();
  }, []); // [] = Sadece component mount edildiğinde (uygulama açıldığında) çalışır

  // Giriş yapma fonksiyonu
  const login = async (loginIdentifier, password) => {
    try {
      // 1. API'den token'ı al (response = { token: '...' })
      const response = await authApi.login(loginIdentifier, password);
      
      // 2. Token'ı state'e koy
      setToken(response.token);
      
      // 3. Token'ı güvenli depolamaya kaydet
      await authStorage.saveToken(response.token);

    } catch (error) {
      console.error("AuthContext login hatası:", error);
      throw error; // Hatayı LoginScreen'in yakalaması için fırlat
    }
  };

  // Çıkış yapma fonksiyonu
  const logout = async () => {
    try {
      // Backend'den token'ı geçersiz kıl (isteğe bağlı)
      await authApi.logout(); 
    } catch (error) { // <-- HATA BURADAYDI, PARANTEZ { EKLENDİ
      console.error("Backend logout hatası:", error);
    } finally {
      // Her durumda cihazdan ve state'ten sil
      setToken(null);
      await authStorage.removeToken();
    }
  };
  
  // Register (Kayıt) fonksiyonu
  const register = async (userData) => {
    try {
      // Sadece kayıt API'sini çağırır, state'i değiştirmez
      const response = await authApi.register(userData);
      return response; 
    } catch (error) {
      console.error("AuthContext register hatası:", error);
      throw error; 
    }
  };

  // Provider'ın alt bileşenlere (tüm uygulamaya) sağlayacağı değerler
  const value = {
    token, // Sadece token
    isLoading,
    login,
    logout,
    register,
    // Diğer authApi fonksiyonları
    requestPasswordReset: authApi.requestPasswordReset,
    performPasswordReset: authApi.performPasswordReset,
    resendVerificationToken: authApi.resendVerificationToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Kolay kullanım için özel bir Hook
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth, AuthProvider içinde kullanılmalıdır');
  }
  return context;
};

export { AuthProvider, useAuth };