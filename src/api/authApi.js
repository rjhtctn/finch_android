import client from './client'; // Yapılandırdığımız ana Axios istemcisi

/**
 * Giriş yapmak için API'ye istek atar.
 * @param {string} loginIdentifier - Kullanıcının girdiği email VEYA username
 * @param {string} password 
 * @returns {Promise<{token: string}>} - API'den dönen { token: "..." } nesnesi
 */
const login = async (loginIdentifier, password) => {
  try {
    // Backend'deki LoginRequestDto ile tam uyumlu
    const response = await client.post('/api/auth/login', {
      loginIdentifier: loginIdentifier,
      password: password,
    });
    // response.data = { token: "jwt-token-burada" }
    return response.data;
  } catch (error) {
    console.error("Giriş API hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Giriş yapılamadı');
  }
};

/**
 * Yeni kullanıcı kaydı için API'ye istek atar.
 * @param {object} userData - { username, email, password, firstName, lastName }
 * @returns {Promise<object>} - API'den dönen UserResponseDto
 */
const register = async (userData) => {
   try {
    // Backend'deki RegisterRequestDto ile tam uyumlu
    // userData objesi { username, email, password, ... } içermeli
    const response = await client.post('/api/auth/register', userData);
    // response.data = UserResponseDto
    return response.data;
  } catch (error) {
    console.error("Kayıt API hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kayıt yapılamadı');
  }
};

/**
 * Çıkış yapmak için API'ye istek atar.
 * Token, client.js'deki interceptor tarafından otomatik eklenecek.
 * @returns {Promise<string>} - "Logout successful..." mesajı
 */
const logout = async () => {
  try {
    const response = await client.post('/api/auth/logout');
    return response.data;
  } catch (error) {
    console.error("Çıkış API hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Çıkış yapılamadı');
  }
};

/**
 * Hesap doğrulama linkinden gelen token'ı API'ye gönderir.
 * @param {string} token - Emailden gelen doğrulama token'ı
 * @returns {Promise<string>} - "Account Activated..." mesajı
 */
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

/**
 * Yeni doğrulama emaili göndermek için istek atar.
 * @param {string} email - Kullanıcının emaili
 * @returns {Promise<string>} - "If an account..." mesajı
 */
const resendVerificationToken = async (email) => {
  try {
    // Backend'deki ResendTokenRequestDto ile uyumlu
    const response = await client.post('/api/auth/resend-verification', {
      email: email
    });
    return response.data;
  } catch (error) {
    console.error("Token yeniden gönderme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('İstek gönderilemedi');
  }
};

/**
 * Şifre sıfırlama talebi (email) gönderir.
 * @param {string} email - Kullanıcının emaili
 * @returns {Promise<string>} - "If an account..." mesajı
 */
const requestPasswordReset = async (email) => {
  try {
    // Backend'deki ForgotPasswordRequestDto ile uyumlu
    const response = await client.post('/api/auth/forgot-password', {
      email: email
    });
    return response.data;
  } catch (error) {
    console.error("Şifre sıfırlama talebi hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('İstek gönderilemedi');
  }
};

/**
 * Gelen token ve yeni şifre ile şifreyi günceller.
 * @param {string} token - Emailden gelen sıfırlama token'ı
 * @param {string} newPassword - Kullanıcının yeni şifresi
 * @returns {Promise<string>} - "Password has been reset..." mesajı
 */
const performPasswordReset = async (token, newPassword) => {
  try {
    // Backend'deki ResetPasswordRequestDto ile uyumlu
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


// Tüm fonksiyonları export edelim
export {
  login,
  register,
  logout,
  verifyAccount,
  resendVerificationToken,
  requestPasswordReset,
  performPasswordReset
};