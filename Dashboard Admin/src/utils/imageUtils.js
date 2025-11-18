const API_BASE_URL = 'http://localhost:5000';

/**
 * تحويل رابط صورة نسبي إلى رابط مطلق
 * @param {string} imageUrl - رابط الصورة
 * @returns {string} - الرابط المطلق للصورة
 */
export const getFullImageUrl = (imageUrl) => {
    if (!imageUrl) return '';

    // إذا كان الرابط يبدأ بـ http، فهو مطلق بالفعل
    if (imageUrl.startsWith('http')) {
        return imageUrl;
    }

    // إذا كان الرابط نسبياً، أضف العنوان الأساسي
    if (imageUrl.startsWith('/')) {
        return `${API_BASE_URL}${imageUrl}`;
    }

    // بخلاف ذلك، أضفه كـ uploads
    return `${API_BASE_URL}/uploads/${imageUrl}`;
};

/**
 * التحقق من صحة رابط الصورة
 * @param {string} imageUrl - رابط الصورة
 * @returns {boolean}
 */
export const isValidImageUrl = (imageUrl) => {
    if (!imageUrl) return false;
    return imageUrl.startsWith('http') || imageUrl.startsWith('/uploads');
};

export default getFullImageUrl;
