import client from './client';

export const acceptFollowRequest = async (requestId) => {
  try {
    const response = await client.post(`/api/follow-request/${requestId}/accept`);
    return response.data;
  } catch (error) {
    console.error("Takip isteği kabul hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takip isteği kabul edilemedi');
  }
};

export const rejectFollowRequest = async (requestId) => {
  try {
    const response = await client.post(`/api/follow-request/${requestId}/reject`);
    return response.data;
  } catch (error) {
    console.error("Takip isteği reddetme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takip isteği reddedilemedi');
  }
};

export const getPendingFollowRequests = async () => {
  try {
    const response = await client.get('/api/follow-request/pending');
    return response.data;
  } catch (error) {
    console.error("Bekleyen takip isteklerini alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Bekleyen istekler alınamadı');
  }
};