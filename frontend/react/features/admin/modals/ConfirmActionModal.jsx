import { IconAlertTriangle, IconClose } from '../../../components/common/Icons';

export default function ConfirmActionModal({
  isOpen,
  variant = 'danger', // 'danger' | 'warning' | 'deactivate'
  title,
  message,
  noticeBox,
  warningBox,
  confirmLabel,
  confirmDisabled = false,
  onClose,
  onConfirm,
}) {
  if (!isOpen) return null;

  if (variant === 'deactivate') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-card" style={{ maxWidth: '480px' }} onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{title}</h2>
            <button type="button" className="close-modal-btn" onClick={onClose}>
              <IconClose size={18} />
            </button>
          </div>

          <div style={{ padding: '8px 0 20px 0' }}>
            <p style={{ color: '#334155', fontSize: '0.92rem', lineHeight: '1.5', margin: '0 0 16px 0' }}>{message}</p>
            {noticeBox && (
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '12px 16px',
                  fontSize: '0.82rem',
                  color: '#64748b',
                  lineHeight: '1.45',
                }}
              >
                {noticeBox}
              </div>
            )}
          </div>

          <div className="modal-actions" style={{ marginTop: 0 }}>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className="btn-user-deactivate"
              style={{ padding: '11px 20px' }}
              disabled={confirmDisabled}
              onClick={onConfirm}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: variant === 'danger' ? '460px' : '440px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '12px',
              color: variant === 'danger' ? '#dc2626' : '#d97706',
            }}
          >
            <IconAlertTriangle size={34} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>{title}</h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', lineHeight: 1.6 }}>{message}</p>

          {warningBox && (
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fee2e2',
                color: '#dc2626',
                padding: '12px',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: 600,
                marginTop: '14px',
              }}
            >
              {warningBox}
            </div>
          )}
        </div>

        <div className="modal-actions" style={{ justifyContent: 'center' }}>
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="action-delete-btn"
            style={{
              padding: '11px 22px',
              background: confirmDisabled ? '#f1f5f9' : '#dc2626',
              color: confirmDisabled ? '#94a3b8' : '#ffffff',
              border: 'none',
              fontWeight: 700,
            }}
            disabled={confirmDisabled}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
