import client from './client'; // Ana Axios istemcimiz

// --- Profil ve Kullanıcı Bilgileri ---

/**
 * (GET /api/user/me)
 * Giriş yapmış olan kullanıcının detaylı profil bilgilerini çeker.
 * @returns {Promise<object>} - UserMeResponseDto
 */
export const getMyProfile = async () => {
  try {
    const response = await client.get('/api/user/me');
    return response.data;
  } catch (error) {
    console.error("Get My Profile hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Profil bilgileri alınamadı');
  }
};

/**
 * (GET /api/user/{username})
 * Herhangi bir kullanıcının (username ile) herkese açık profil bilgilerini çeker.
 * @param {string} username - Bakılacak kullanıcının 'username'i
 * @returns {Promise<object>} - UserProfileResponseDto
 */
export const getUserProfile = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}`);
    return response.data;
  } catch (error) {
    console.error("User Profile alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcı profili alınamadı');
  }
};

/**
 * (GET /api/user)
 * Tüm kullanıcıların bir listesini çeker.
 * @returns {Promise<Array<object>>} - List<UserResponseDto>
 */
export const getAllUsers = async () => {
  try {
    const response = await client.get('/api/user');
    return response.data;
  } catch (error) {
    console.error("Tüm kullanıcıları alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcılar alınamadı');
  }
};

/**
 * (PUT /api/user/me/profile)
 * Giriş yapmış kullanıcının profil bilgilerini (bio, location vb.) günceller.
 * @param {object} profileData - UpdateUserProfileRequestDto ( { firstName, lastName, bio, location, website } )
 * @returns {Promise<object>} - UserMeResponseDto
 */
export const updateMyProfile = async (profileData) => {
  try {
    const response = await client.put('/api/user/me/profile', profileData);
    return response.data;
  } catch (error) {
    console.error("Profil güncelleme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Profil güncellenemedi');
  }
};

/**
 * (DELETE /api/user/me)
 * Giriş yapmış kullanıcının hesabını siler.
 * @returns {Promise<any>} - 204 No Content
 */
export const deleteMyAccount = async () => {
  try {
    const response = await client.delete('/api/user/me');
    return response.data;
  } catch (error) {
    console.error("Hesap silme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Hesap silinemedi');
  }
};

// --- Resim Yükleme (FormData) ---

/**
 * (PUT /api/user/me/profile-photo)
 * Giriş yapmış kullanıcının profil fotoğrafını günceller.
 * @param {File} imageFile - Cihazdan seçilen resim dosyası
 * @returns {Promise<object>} - UserMeResponseDto
 */
export const updateProfilePhoto = async (imageFile) => {
  const formData = new FormData();
  // Controller'daki @RequestPart("image") ile key'in ("image") eşleşmesi GEREKİR
  formData.append('image', imageFile);

  try {
    const response = await client.put('/api/user/me/profile-photo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data', // FormData için bu header şart
      },
    });
    return response.data;
  } catch (error) {
    console.error("Profil fotoğrafı güncelleme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Fotoğraf güncellenemedi');
  }
};

/**
 * (PUT /api/user/me/banner-photo)
 * Giriş yapmış kullanıcının banner (kapak) fotoğrafını günceller.
 * @param {File} imageFile - Cihazdan seçilen resim dosyası
 * @returns {Promise<object>} - UserMeResponseDto
 */
export const updateBannerPhoto = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile); // @RequestPart("image")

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

// --- Güvenlik (Şifre/Email) ---

/**
 * (PUT /api/user/me/password)
 * Giriş yapmış kullanıcının şifresini değiştirir.
 * @param {object} passwordData - ChangePasswordRequestDto ( { currentPassword, newPassword } )
 * @returns {Promise<string>} - "Password changed successfully."
 */
export const changePassword = async (passwordData) => {
  try {
    const response = await client.put('/api/user/me/password', passwordData);
    return response.data;
  } catch (error) {
    console.error("Şifre değiştirme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Şifre değiştirilemedi');
  }
};

/**
 * (PUT /api/user/me/email)
 * Giriş yapmış kullanıcının email adresini değiştirir.
 * @param {string} email - Yeni email adresi
 * @returns {Promise<void>}
 */
export const changeEmail = async (email) => {
  try {
    // DTO'ya (ChangeEmailRequestDto) uyması için { email: ... } olarak gönderilir
    const response = await client.put('/api/user/me/email', { email: email });
    return response.data;
  } catch (error) {
    console.error("Email değiştirme hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Email değiştirilemedi');
  }
};

// --- Finch (Tweet) İlişkileri ---

/**
 * (GET /api/user/me/finch)
 * Giriş yapmış kullanıcının kendi finchlerini (tweetlerini) çeker.
 * @returns {Promise<Array<object>>} - List<FinchResponseDto>
 */
export const getMyFinches = async () => {
  try {
    const response = await client.get('/api/user/me/finch');
    return response.data;
  } catch (error) {
    console.error("My Finches alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Finchler alınamadı');
  }
};

/**
 * (GET /api/user/{username}/finch)
 * Belirli bir kullanıcının finchlerini (tweetlerini) çeker.
 * @param {string} username - Bakılacak kullanıcının 'username'i
 * @returns {Promise<Array<object>>} - List<FinchResponseDto>
 */
export const getUserFinches = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}/finch`);
    return response.data;
  } catch (error) {
    console.error("User Finches alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Kullanıcı finchleri alınamadı');
  }
};

/**
 * (GET /api/user/me/liked_finches)
 * Giriş yapmış kullanıcının beğendiği finchleri çeker.
 * @returns {Promise<Array<object>>} - List<FinchResponseDto>
 */
export const getMyLikedFinches = async () => {
  try {
    const response = await client.get('/api/user/me/liked_finches');
    return response.data;
  } catch (error) {
    console.error("Beğenilen finchleri alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Beğenilen finchler alınamadı');
  }
};

// --- Takipçi / Takip Edilen ---

/**
 * (GET /api/user/{username}/followers)
 * Belirli bir kullanıcının takipçilerini listeler.
 * @param {string} username - Bakılacak kullanıcının 'username'i
 * @returns {Promise<Array<object>>} - List<UserResponseDto>
 */
export const getUserFollowers = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}/followers`);
    return response.data;
  } catch (error) {
    console.error("Takipçileri alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takipçiler alınamadı');
  }
};

/**
 * (GET /api/user/{username}/following)
 * Belirli bir kullanıcının takip ettiklerini listeler.
 * @param {string} username - Bakılacak kullanıcının 'username'i
 * @returns {Promise<Array<object>>} - List<UserResponseDto>
 */
export const getUserFollowing = async (username) => {
  try {
    const response = await client.get(`/api/user/${username}/following`);
    return response.data;
  } catch (error) {
    console.error("Takip edilenleri alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takip edilenler alınamadı');
  }
};

/**
 * (GET /api/user/me/followers)
 * Giriş yapmış kullanıcının kendi takipçilerini listeler.
 * @returns {Promise<Array<object>>} - List<UserResponseDto>
 */
export const getMyFollowers = async () => {
  try {
    const response = await client.get('/api/user/me/followers');
    return response.data;
  } catch (error) {
    console.error("Takipçilerimi alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takipçilerim alınamadı');
  }
};

/**
 * (GET /api/user/me/following)
 * Giriş yapmış kullanıcının kendi takip ettiklerini listeler.
 * @returns {Promise<Array<object>>} - List<UserResponseDto>
 */
export const getMyFollowing = async () => {
  try {
    const response = await client.get('/api/user/me/following');
    return response.data;
  } catch (error) {
    console.error("Takip ettiklerimi alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Takip ettiklerim alınamadı');
  }
};

// --- Gizlilik ---

/**
 * (POST /api/user/set-private)
 * Giriş yapmış kullanıcının hesabını "Gizli" moda alır.
 * @returns {Promise<string>}
 */
export const setAccountPrivate = async () => {
  try {
    const response = await client.post('/api/user/set-private');
    return response.data;
  } catch (error) {
    console.error("Hesabı gizliye alma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Hesap gizliye alınamadı');
  }
};

/**
 * (POST /api/user/set-public)
 * Giriş yapmış kullanıcının hesabını "Herkese Açık" moda alır.
 * @returns {Promise<string>}
 */
export const setAccountPublic = async () => {
  try {
    const response = await client.post('/api/user/set-public');
    return response.data;
  } catch (error) {
    console.error("Hesabı açma hatası:", error.response?.data || error.message);
    throw error.response?.data || new Error('Hesap açılmadı');
  }
};