import { IconClose } from '../../../components/common/Icons';

export default function GestionnaireFormModal({
  isOpen,
  mode,
  formData,
  submitting,
  onClose,
  onChange,
  onSubmit,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{mode === 'add' ? 'Create Gestionnaire Account' : `Edit ${formData.name}`}</h2>
          <button type="button" className="close-modal-btn" onClick={onClose}>
            <IconClose size={18} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-group-item" style={{ marginBottom: '16px' }}>
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Alexandre Moreau"
              value={formData.name}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group-item" style={{ marginBottom: '16px' }}>
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              placeholder="e.g. operations@prestige-motors.com"
              value={formData.email}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group-item" style={{ marginBottom: '20px' }}>
            <label>{mode === 'add' ? 'Password *' : 'New Password (Leave blank to keep unchanged)'}</label>
            <input
              type="password"
              name="password"
              placeholder={mode === 'add' ? 'Minimum 6 characters' : 'Enter new password'}
              value={formData.password}
              onChange={onChange}
              required={mode === 'add'}
              minLength={6}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-car-btn" disabled={submitting}>
              {submitting ? 'Saving...' : mode === 'add' ? 'Create Gestionnaire' : 'Update Credentials'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
