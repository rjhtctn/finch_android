const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

if (!BASE_URL) {
  console.error("HATA: EXPO_PUBLIC_API_URL .env dosyasında bulunamadı.");
}

export default BASE_URL;