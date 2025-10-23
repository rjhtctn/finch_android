import React, { createContext, useState, useContext, useEffect } from 'react';
import * as authStorage from '../services/authStorage';
import * as authApi from '../api/authApi';

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 

  useEffect(() => {
    const restoreUserSession = async () => {
      try {
        const storedToken = await authStorage.getToken();
        
        if (storedToken) {
          setToken(storedToken);
        }
      } catch (error) {
        console.log("Oturum yenileme hatası:", error);
        setToken(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreUserSession();
  }, []); 
  const login = async (loginIdentifier, password) => {
    try {
      const response = await authApi.login(loginIdentifier, password);
      
      setToken(response.token);
      
      await authStorage.saveToken(response.token);

    } catch (error) {
      console.error("AuthContext login hatası:", error);
      throw error; 
    }
  };

  const logout = async () => {
    try {
      await authApi.logout(); 
    } catch (error) { 
      console.error("Backend logout hatası:", error);
    } finally {
      setToken(null);
      await authStorage.removeToken();
    }
  };
  
  const register = async (userData) => {
    try {
      const response = await authApi.register(userData);
      return response; 
    } catch (error) {
      console.error("AuthContext register hatası:", error);
      throw error; 
    }
  };

  const value = {
    token, 
    isLoading,
    login,
    logout,
    register,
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

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth, AuthProvider içinde kullanılmalıdır');
  }
  return context;
};

export { AuthProvider, useAuth };