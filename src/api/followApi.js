import client from './client';

export const followUser = async (username) => {
  try {
    const response = await client.post('/api/follow', { username: username });
    return response.data;
  } catch (error) {
    console.error("Takip etme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcı takip edilemedi');
  }
};

export const unfollowUser = async (username) => {
  try {
    const response = await client.delete(`/api/follow/${username}`);
    return response.data;
  } catch (error) {
    console.error("Takipten çıkarma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcı takipten çıkarılamadı');
  }
};

export const removeFollower = async (username) => {
  try {
    const response = await client.delete(`/api/follow/remove-follower/${username}`);
    return response.data;
  } catch (error) {
    console.error("Takipçi çıkarma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takipçi çıkarılamadı');
  }
};