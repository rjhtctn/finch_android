import client from './client'; 

export const repostFinch = async (finchId) => {
  try {
    const response = await client.post(`/api/repost/${finchId}`);
    return response.data;
  } catch (error) {
    console.error("Repost yapma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Repost yapılamadı');
  }
};

export const removeRepost = async (finchId) => {
  try {
    const response = await client.delete(`/api/repost/${finchId}`);
    return response.data;
  } catch (error) { 
    console.error("Repost kaldırma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Repost kaldırılamadı');
  }
};