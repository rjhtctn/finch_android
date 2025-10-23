import client from './client'; 

export const toggleBookmark = async (finchId) => {
  try {
    const response = await client.post(`/api/bookmark/${finchId}/toggle`);
    return response.data; 
  } catch (error) {
    console.error("Yer imi değiştirme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Yer imi değiştirilemedi');
  }
};

export const getMyBookmarks = async () => {
  try {
    const response = await client.get('/api/bookmark');
    return response.data;
  } catch (error) {
    console.error("Yer imlerini alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Yer imleri alınamadı');
  }
};