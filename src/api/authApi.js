import client from './client'; 

const login = async (loginIdentifier, password) => {
  try {
    const response = await client.post('/api/auth/login', {
      loginIdentifier: loginIdentifier,
      password: password,
    });
    return response.data;
  } catch (error) {
    console.error("Giriş API hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Giriş yapılamadı');
  }
};

const register = async (userData) => {
   try {
    const response = await client.post('/api/auth/register', userData);
    return response.data;
  } catch (error) {
    console.error("Kayıt API hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kayıt yapılamadı');
  }
};

const logout = async () => {
  try {
    const response = await client.post('/api/auth/logout');
    return response.data;
  } catch (error) {
    console.error("Çıkış API hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Çıkış yapılamadı');
  }
};

const verifyAccount = async (token) => {
  try {
    const response = await client.get('/api/auth/verify', {
      params: { token: token }
    });
    return response.data;
  } catch (error) {
    console.error("Hesap doğrulama hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Hesap doğrulanamadı');
  }
};

const resendVerificationToken = async (email) => {
  try {
    const response = await client.post('/api/auth/resend-verification', {
      email: email
    });
    return response.data;
  } catch (error) {
    console.error("Token yeniden gönderme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('İstek gönderilemedi');
  }
};

const requestPasswordReset = async (email) => {
  try {
    const response = await client.post('/api/auth/forgot-password', {
      email: email
    });
    return response.data;
  } catch (error) {
    console.error("Şifre sıfırlama talebi hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('İstek gönderilemedi');
  }
};

const performPasswordReset = async (token, newPassword) => {
  try {
    const response = await client.post('/api/auth/reset-password', {
      token: token,
      newPassword: newPassword
    });
    return response.data;
  } catch (error) {
    console.error("Şifre sıfırlama hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Şifre sıfırlanamadı');
  }
};

export {
  login,
  register,
  logout,
  verifyAccount,
  resendVerificationToken,
  requestPasswordReset,
  performPasswordReset
};