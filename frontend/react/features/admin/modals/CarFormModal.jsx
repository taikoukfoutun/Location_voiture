import { useRef } from 'react';
import { IconCamera } from '../../../components/common/Icons';

export default function CarFormModal({
  isOpen,
  modalMode,
  formData,
  imagePreview,
  submitting,
  onClose,
  onChange,
  onFileChange,
  onSelectPreset,
  onClearImage,
  onSubmit,
}) {
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{modalMode === 'add' ? 'Add Vehicle to Fleet' : `Edit ${formData.brand} ${formData.model}`}</h2>
          <button type="button" className="close-modal-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-grid-2">
            <div className="form-group-item">
              <label>Brand *</label>
              <input
                type="text"
                name="brand"
                placeholder="e.g. Porsche, Ferrari, Aston Martin"
                value={formData.brand}
                onChange={onChange}
                required
              />
            </div>
            <div className="form-group-item">
              <label>Model *</label>
              <input
                type="text"
                name="model"
                placeholder="e.g. 911 GT3 RS, Roma, DBS Superleggera"
                value={formData.model}
                onChange={onChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group-item">
              <label>Model Year *</label>
              <input
                type="number"
                name="year"
                min="1980"
                max={new Date().getFullYear() + 2}
                value={formData.year}
                onChange={onChange}
                required
              />
            </div>
            <div className="form-group-item">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={onChange}>
                <option value="Sports">Sports</option>
                <option value="Electric">Electric</option>
                <option value="Luxury Sedan">Luxury Sedan</option>
                <option value="SUV">SUV</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group-item">
              <label>License Plate (Unique) *</label>
              <input
                type="text"
                name="license_plate"
                placeholder="e.g. VD-911-RS"
                value={formData.license_plate}
                onChange={onChange}
                required
              />
            </div>
            <div className="form-group-item">
              <label>Daily Rental Rate ($) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                name="daily_rate"
                placeholder="e.g. 1,450.00"
                value={formData.daily_rate}
                onChange={onChange}
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group-item">
              <label>Transmission *</label>
              <select name="transmission" value={formData.transmission} onChange={onChange}>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
            <div className="form-group-item">
              <label>Fuel Type *</label>
              <select name="fuel_type" value={formData.fuel_type} onChange={onChange}>
                <option value="Petrol">Petrol</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group-item">
              <label>Seats *</label>
              <input
                type="number"
                name="seating_capacity"
                min="1"
                max="12"
                value={formData.seating_capacity}
                onChange={onChange}
                required
              />
            </div>
            <div className="form-group-item">
              <label>Horsepower (HP)</label>
              <input
                type="number"
                name="horsepower"
                placeholder="e.g. 640"
                value={formData.horsepower}
                onChange={onChange}
              />
            </div>
          </div>

          <div className="form-group-item" style={{ marginBottom: '18px' }}>
            <label>Availability Status</label>
            <select name="status" value={formData.status} onChange={onChange}>
              <option value="available">● Available for Dispatch</option>
              <option value="rented">● Currently Chartered / Rented</option>
              <option value="maintenance">● In Atelier / Maintenance</option>
            </select>
          </div>

          <div className="form-group-item">
            <label>Vehicle Presentation Image</label>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              style={{ display: 'none' }}
              onChange={onFileChange}
            />

            <div className="image-uploader-box" onClick={() => fileInputRef.current && fileInputRef.current.click()}>
              {imagePreview ? (
                <div className="image-preview-wrap" onClick={(e) => e.stopPropagation()}>
                  <img src={imagePreview} alt="Preview" className="preview-img" />
                  <button type="button" className="remove-preview-btn" onClick={onClearImage}>
                    ✕ Remove Image
                  </button>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px', color: '#64748b' }}>
                    <IconCamera size={26} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>
                    Upload high-resolution vehicle photo
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '3px' }}>Supports JPEG, PNG, WEBP.</div>
                </div>
              )}
            </div>

            <div className="preset-buttons-row">
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Presets:</span>
              <button
                type="button"
                className="preset-btn"
                onClick={() => onSelectPreset('/react/assets/luxury_coastal_car.jpg')}
              >
                Taycan Blue
              </button>
              <button type="button" className="preset-btn" onClick={() => onSelectPreset('/react/assets/car.jpeg')}>
                GT3 RS Red
              </button>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-car-btn" disabled={submitting}>
              {submitting ? 'Saving Vehicle...' : modalMode === 'add' ? 'Add to Fleet' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
