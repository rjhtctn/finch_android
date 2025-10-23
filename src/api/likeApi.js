import client from './client'; 

export const likeFinch = async (finchId) => {
  try {
    const response = await client.post(`/api/finch/${finchId}/likes`);
    return response.data;
  } catch (error) {
    console.error("Beğenme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Beğenme işlemi başarısız');
  }
};

export const unlikeFinch = async (finchId) => {
  try {
    const response = await client.delete(`/api/finch/${finchId}/likes`);
    return response.data;
  } catch (error) {
    console.error("Beğeni geri alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Beğeni geri alınamadı');
  }
};