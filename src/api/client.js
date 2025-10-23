import axios from 'axios';
import BASE_URL from '../constants/api';
import { getToken } from '../services/authStorage'; // Henüz oluşturmadık, ama birazdan oluşturacağız

// Ana Axios istemcisini oluştur
const client = axios.create({
  baseURL: BASE_URL,
});

// Axios Interceptor (Araya Girici)
// Bu kod, biz API'ye *herhangi bir istek göndermeden hemen önce* çalışır.
client.interceptors.request.use(
  async (config) => {
    // 1. Cihazın hafızasından (SecureStore) token'ı al
    const token = await getToken();

    // 2. Eğer token varsa, bu isteğin header'ına "Authorization" olarak ekle
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    // 3. Yapılandırılmış isteği devam ettir
    return config;
  },
  (error) => {
    // İstek yapılandırılırken bir hata olursa
    return Promise.reject(error);
  }
);

export default client;