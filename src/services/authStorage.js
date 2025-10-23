import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'finch_auth_token';

const saveToken = async (token) => {
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } catch (error) {
    console.error("Token kaydedilirken hata oluştu", error);
  }
};

const getToken = async () => {
  try {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    return token;
  } catch (error) {
    console.error("Token alınırken hata oluştu", error);
    return null;
  }
};

const removeToken = async () => {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error("Token silinirken hata oluştu", error);
  }
};

export { saveToken, getToken, removeToken };