import client from './client'; 

export const searchUsers = async (query, pageable) => {
  try {
    const params = {
      q: query,
      ...pageable, 
    };
    const response = await client.get('/api/search/users', { params });
    return response.data; 
  } catch (error) {
    console.error("Kullanıcı arama hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcı araması başarısız');
  }
};

export const searchFinches = async (query, pageable) => {
  try {
    const params = {
      q: query,
      ...pageable,
    };
    const response = await client.get('/api/search/finches', { params });
    return response.data;
  } catch (error) {
    console.error("Finch arama hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Finch araması başarısız');
  }
};

export const searchAll = async (query, pageable) => {
  try {
    const params = {
      q: query,
      ...pageable,
    };
    const response = await client.get('/api/search/all', { params });
    return response.data;
  } catch (error) {
    console.error("Kombine arama hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kombine arama başarısız');
  }
};