import client from './client'; 

export const getMyProfile = async () => {
  try {
    const response = await client.get('/api/user/me');
    return response.data;
  } catch (error) {
    console.error("Get My Profile hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Profil bilgileri alınamadı');
  }
};

export const getUserProfile = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}`);
    return response.data;
  } catch (error) {
    console.error("User Profile alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcı profili alınamadı');
  }
};

export const getAllUsers = async () => {
  try {
    const response = await client.get('/api/user');
    return response.data;
  } catch (error) {
    console.error("Tüm kullanıcıları alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcılar alınamadı');
  }
};

export const updateMyProfile = async (profileData) => {
  try {
    const response = await client.put('/api/user/me/profile', profileData);
    return response.data;
  } catch (error) {
    console.error("Profil güncelleme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Profil güncellenemedi');
  }
};

export const deleteMyAccount = async () => {
  try {
    const response = await client.delete('/api/user/me');
    return response.data;
  } catch (error) {
    console.error("Hesap silme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Hesap silinemedi');
  }
};

export const updateProfilePhoto = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);

  try {
    const response = await client.put('/api/user/me/profile-photo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data', 
      },
    });
    return response.data;
  } catch (error) {
    console.error("Profil fotoğrafı güncelleme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Fotoğraf güncellenemedi');
  }
};

export const updateBannerPhoto = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);

  try {
    const response = await client.put('/api/user/me/banner-photo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Banner fotoğrafı güncelleme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Banner güncellenemedi');
  }
};

export const changePassword = async (passwordData) => {
  try {
    const response = await client.put('/api/user/me/password', passwordData);
    return response.data;
  } catch (error) {
    console.error("Şifre değiştirme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Şifre değiştirilemedi');
  }
};

export const changeEmail = async (email) => {
  try {
    const response = await client.put('/api/user/me/email', { email: email });
    return response.data;
  } catch (error) {
    console.error("Email değiştirme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Email değiştirilemedi');
  }
};

export const getMyFinches = async () => {
  try {
    const response = await client.get('/api/user/me/finch');
    return response.data;
  } catch (error) {
    console.error("My Finches alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Finchler alınamadı');
  }
};

export const getUserFinches = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}/finch`);
    return response.data;
  } catch (error) {
    console.error("User Finches alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcı finchleri alınamadı');
  }
};

export const getMyLikedFinches = async () => {
  try {
    const response = await client.get('/api/user/me/liked_finches');
    return response.data;
  } catch (error) {
    console.error("Beğenilen finchleri alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Beğenilen finchler alınamadı');
  }
};

export const getUserFollowers = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}/followers`);
    return response.data;
  } catch (error) {
    console.error("Takipçileri alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takipçiler alınamadı');
  }
};

export const getUserFollowing = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}/following`);
    return response.data;
  } catch (error) {
    console.error("Takip edilenleri alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takip edilenler alınamadı');
  }
};


export const getMyFollowers = async () => {
  try {
    const response = await client.get('/api/user/me/followers');
    return response.data;
  } catch (error) {
    console.error("Takipçilerimi alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takipçilerim alınamadı');
  }
};

export const getMyFollowing = async () => {
  try {
    const response = await client.get('/api/user/me/following');
    return response.data;
  } catch (error) {
    console.error("Takip ettiklerimi alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takip ettiklerim alınamadı');
  }
};

export const setAccountPrivate = async () => {
  try {
    const response = await client.post('/api/user/set-private');
    return response.data;
  } catch (error) {
    console.error("Hesabı gizliye alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Hesap gizliye alınamadı');
  }
};

export const setAccountPublic = async () => {
  try {
    const response = await client.post('/api/user/set-public');
    return response.data;
  } catch (error) {
    console.error("Hesabı açma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Hesap açılmadı');
  }
};