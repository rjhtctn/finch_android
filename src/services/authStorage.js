import * as SecureStore from 'expo-secure-store';

// Cihazda token'ı saklamak için kullanacağımız anahtar (key)
const TOKEN_KEY = 'finch_auth_token';

/**
 * Aldığı token'ı güvenli depolama alanına kaydeder.
 * @param {string} token - Kaydedilecek auth token'ı.
 */
const saveToken = async (token) => {
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } catch (error) {
    console.error("Token kaydedilirken hata oluştu", error);
  }
};

/**
 * Güvenli depolama alanından token'ı okur.
 * @returns {Promise<string|null>} - Kayıtlı token'ı veya bulamazsa null döner.
 */
const getToken = async () => {
  try {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    return token;
  } catch (error) {
    console.error("Token alınırken hata oluştu", error);
    return null;
  }
};

/**
 * Güvenli depolama alanından token'ı siler (logout işlemi için).
 */
const removeToken = async () => {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error("Token silinirken hata oluştu", error);
  }
};

// Bu fonksiyonları diğer dosyalarda kullanmak için export edelim
export { saveToken, getToken, removeToken };