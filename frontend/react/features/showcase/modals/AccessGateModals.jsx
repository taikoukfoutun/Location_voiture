import { getStoredUser } from '../../../api/client';
import { IconArrowRight, IconClose, IconIdBadge } from '../../../components/common/Icons';

export function AuthGateModal({ car, onClose, onOpenLogin, onOpenRegister }) {
  if (!car) return null;

  return (
    <div className="modal-backdrop-blur" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-x" onClick={onClose}>
          <IconClose size={16} />
        </button>

        <div className="auth-gate-body">
          <div className="gate-icon-halo">
            <IconIdBadge size={32} />
          </div>

          <div className="gate-car-preview-pill">
            <span>
              {car.brand} {car.model}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span style={{ color: '#090a0f', fontFamily: 'Space Grotesk, sans-serif' }}>
              ${Number(car.daily_rate).toFixed(0)} / day
            </span>
          </div>

          <h3 className="gate-title">Sign In to Reserve Vehicle</h3>
          <p className="gate-desc">
            To complete your booking and verify your driver profile (driver&apos;s license and contact information),
            please sign in or create your verified driver account in under 2 minutes.
          </p>

          <div className="gate-actions-stack">
            <button
              type="button"
              className="btn-gate-signin"
              onClick={() => {
                onClose();
                onOpenLogin(car);
              }}
            >
              <span>Sign In to Continue Booking</span>
              <IconArrowRight size={15} />
            </button>

            <button
              type="button"
              className="btn-gate-register"
              onClick={() => {
                onClose();
                onOpenRegister(car);
              }}
            >
              Create New Account (Free)
            </button>

            <button type="button" className="btn-gate-cancel" onClick={onClose}>
              Keep Browsing Fleet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VerificationGateModal({ car, user, onClose, onOpenUserPortal }) {
  if (!car) return null;

  const activeU = user || getStoredUser() || {};
  const hasAv = Boolean(activeU.avatar);
  const hasPh = Boolean(activeU.phone && String(activeU.phone).trim().length > 5);
  const hasDc = Boolean(activeU.license_uploaded || activeU.license_document);

  return (
    <div className="modal-backdrop-blur" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-x" onClick={onClose}>
          <IconClose size={16} />
        </button>

        <div className="auth-gate-body">
          <div className="gate-icon-halo">
            <IconIdBadge size={32} />
          </div>

          <div className="gate-car-preview-pill">
            <span>
              {car.brand} {car.model}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span style={{ color: '#090a0f', fontFamily: 'Space Grotesk, sans-serif' }}>
              ${Number(car.daily_rate).toFixed(0)} / day
            </span>
          </div>

          <h3 className="gate-title">Driver Profile Verification Required</h3>
          <p className="gate-desc">
            To complete vehicle reservations, our concierge team requires a verified driver record including your profile picture, contact phone, and an uploaded driver&apos;s license scan.
          </p>

          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '16px 20px',
              margin: '18px 0',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.86rem' }}>
              <span style={{ color: '#334155', fontWeight: 600 }}>Driver Profile Picture</span>
              <span style={{ fontWeight: 700, color: hasAv ? '#10b981' : '#ef4444' }}>
                {hasAv ? '✓ Attached' : '✕ Missing Profile Photo'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.86rem' }}>
              <span style={{ color: '#334155', fontWeight: 600 }}>Phone / WhatsApp Contact</span>
              <span style={{ fontWeight: 700, color: hasPh ? '#10b981' : '#ef4444' }}>
                {hasPh ? '✓ Attached' : '✕ Missing Phone Number'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.86rem' }}>
              <span style={{ color: '#334155', fontWeight: 600 }}>Driver&apos;s License Document</span>
              <span style={{ fontWeight: 700, color: hasDc ? '#10b981' : '#ef4444' }}>
                {hasDc ? '✓ Attached' : '✕ Missing License Scan/PDF'}
              </span>
            </div>
          </div>

          <div className="gate-actions-stack">
            <button
              type="button"
              className="btn-gate-signin"
              onClick={() => {
                onClose();
                onOpenUserPortal();
              }}
            >
              <span>Complete Driver Profile Now</span>
              <IconArrowRight size={15} />
            </button>

            <button type="button" className="btn-gate-cancel" onClick={onClose}>
              Keep Browsing Fleet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
