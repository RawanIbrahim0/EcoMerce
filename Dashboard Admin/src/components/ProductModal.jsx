import React, { useState } from 'react';
import { getFullImageUrl } from '../utils/imageUtils';
import '../styles/ProductModal.css';

export default function ProductModal({ product, onSave, onClose }) {
  const [formData, setFormData] = useState(
    product || {
      name: '',
      price: '',
      image: '',
      type: '',
      description: '',
      size: 'No size',
      rating: 0,
      category: '',
      colors: [],
    }
  );

  const [newColor, setNewColor] = useState(''); // لإضافة لون جديد
  const [imagePreview, setImagePreview] = useState(
    product?.image ? getFullImageUrl(product.image) : null
  );
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddColor = () => {
    if (newColor.trim() !== '') {
      setFormData((prev) => ({
        ...prev,
        colors: [...prev.colors, newColor.trim()],
      }));
      setNewColor('');
    }
  };

  const handleRemoveColor = (index) => {
    setFormData((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== index),
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
      }

      setUploading(true);

      const formDataToSend = new FormData();
      formDataToSend.append('image', file);

      fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formDataToSend,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.imageUrl) {
            setFormData((prev) => ({
              ...prev,
              image: data.imageUrl,
            }));
            setImagePreview(data.imageUrl);
          } else {
            alert('Failed to upload image');
          }
        })
        .catch((error) => {
          console.error('Upload error:', error);
          alert('Error uploading image');
        })
        .finally(() => {
          setUploading(false);
        });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.image) {
      alert('Please upload a product image');
      return;
    }
    onSave(formData); // إرسال البيانات مع مصفوفة الألوان
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
        <form onSubmit={handleSubmit}>
          {/* الاسم والسعر */}
          <div className="form-row">
            <div className="form-group">
              <label>Product Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Price *</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} required />
            </div>
          </div>

          {/* التصنيف والنوع */}
          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <input type="text" name="category" value={formData.category} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Type *</label>
              <input type="text" name="type" value={formData.type} onChange={handleChange} required />
            </div>
          </div>

          {/* المقاس والألوان */}
          <div className="form-row">
            <div className="form-group">
              <label>Size *</label>
              <select name="size" value={formData.size} onChange={handleChange}>
                <option>No size</option>
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>

            {/* إضافة الألوان */}
            <div className="form-group">
              <label>Colors</label>

              {/* Input لإضافة لون جديد */}
              <div className="add-color-container">
                <input
                  type="text"
                  placeholder="Enter color"
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                />
                <button type="button" className="btn-add-color" onClick={handleAddColor}>
                  Add
                </button>
              </div>

              {/* عرض قائمة الألوان */}
              <div className="colors-list">
                {formData.colors.map((color, index) => (
                  <div key={index} className="color-item">
                    <span>{color}</span>
                    <button type="button" className="btn-remove-color" onClick={() => handleRemoveColor(index)}>
                      ✖
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* رفع الصورة */}
          <div className="form-group">
            <label>Product Image *</label>
            <div className="image-upload-container">
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                </div>
              )}

              <label htmlFor="image-input" className="upload-label">
                <span className="upload-icon">📸</span>
                <span>{uploading ? 'جاري الرفع...' : 'اضغط لاختيار صورة'}</span>
                <input id="image-input" type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} style={{ display: 'none' }} />
              </label>

              {imagePreview && (
                <button
                  type="button"
                  className="btn-remove-image"
                  onClick={() => {
                    setImagePreview(null);
                    setFormData((prev) => ({ ...prev, image: '' }));
                  }}
                >
                  Remove Image
                </button>
              )}
            </div>
          </div>

          {/* وصف المنتج */}
          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="4" required></textarea>
          </div>

          {/* تقييم */}
          <div className="form-group">
            <label>Rating</label>
            <input type="number" name="rating" min="0" max="5" step="0.1" value={formData.rating} onChange={handleChange} />
          </div>

          {/* أزرار */}
          <div className="form-actions">
            <button type="submit" className="btn-save" disabled={uploading}>
              {uploading ? 'Uploading...' : 'Save Product'}
            </button>
            <button type="button" className="btn-cancel" onClick={onClose} disabled={uploading}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
