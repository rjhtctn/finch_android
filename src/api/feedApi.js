import client from './client'; 

export const getGlobalFeed = async () => {
  try {
    const response = await client.get('/api/feed/global');
    return response.data;
  } catch (error) {
    console.error("Global feed alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Global feed alınamadı');
  }
};

export const getFollowingFeed = async () => {
  try {
    const response = await client.get('/api/feed/following');
    return response.data;
  } catch (error) {
    console.error("Takip feed'i alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takip feed\'i alınamadı');
  }
};