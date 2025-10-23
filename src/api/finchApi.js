import client from './client'; 

export const createFinch = async (content, images) => {
  const formData = new FormData();

  if (content) {
    formData.append('content', content);
  }

  if (images && images.length > 0) {
    images.forEach(imageFile => {
      formData.append('image', imageFile);
    });
  }

  try {
    const response = await client.post('/api/finch', formData, {
      headers: {
        'Content-Type': 'multipart/form-data', 
      },
    });
    return response.data;
  } catch (error) {
    console.error("Finch oluşturma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Finch oluşturulamadı');
  }
};

export const getFinchById = async (finchId, depth = 2) => {
  try {
    const response = await client.get(`/api/finch/${finchId}`, {
      params: { depth }
    });
    return response.data;
  } catch (error) {
    console.error("Finch alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Finch alınamadı');
  }
};

export const updateFinch = async (finchId, updateData) => {
  const formData = new FormData();
  const { content, deleteImageIds, newImages } = updateData;

  if (content) {
    formData.append('content', content);
  }

  if (deleteImageIds && deleteImageIds.length > 0) {
    deleteImageIds.forEach(id => {
      formData.append('deleteImageIds', id);
    });
  }

  if (newImages && newImages.length > 0) {
    newImages.forEach(imageFile => {
      formData.append('newImages', imageFile);
    });
  }

  try {
    const response = await client.put(`/api/finch/${finchId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Finch güncelleme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Finch güncellenemedi');
  }
};

export const deleteFinch = async (finchId) => {
  try {
    const response = await client.delete(`/api/finch/${finchId}`);
    return response.data;
  } catch (error) {
    console.error("Finch silme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Finch silinemedi');
  }
};

export const replyToFinch = async (parentId, content) => {
  try {
    const body = { content: content };
    const response = await client.post(`/api/finch/${parentId}/reply`, body);
    return response.data;
  } catch (error) {
    console.error("Finch'e yanıtlama hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Yanıtlama başarısız');
  }
};

export const quoteFinch = async (finchId, content) => {
  try {
    const body = { content: content };
    const response = await client.post(`/api/finch/${finchId}/quote`, body);
    return response.data;
  } catch (error) {
    console.error("Finch'i alıntılama hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Alıntılama başarısız');
  }
};

export const getFinchLikes = async (finchId) => {
  try {
    const response = await client.get(`/api/finch/${finchId}/likes`);
    return response.data;
  } catch (error) {
    console.error("Finch beğenilerini alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Beğeniler alınamadı');
  }
};