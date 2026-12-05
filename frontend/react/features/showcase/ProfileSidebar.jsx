import { IconArrowRight, IconClose } from '../../components/common/Icons';

export default function ProfileSidebar({ user, isOpen, onClose, onOpenUserPortal, onLogout }) {
  if (!user) return null;

  return (
    <>
      <div
        className={`profile-sidebar-overlay${isOpen ? ' visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`profile-sidebar${isOpen ? ' open' : ''}`} aria-label="Account panel">
        <div className="profile-sidebar-header">
          <span className="profile-sidebar-title">Account</span>
          <button
            type="button"
            className="profile-sidebar-close"
            onClick={onClose}
            aria-label="Close panel"
          >
            <IconClose size={18} />
          </button>
        </div>

        <div className="profile-sidebar-identity">
          <div className="profile-avatar-large">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name || 'Profile'} className="profile-avatar-img" />
            ) : (
              <span className="profile-avatar-initial">
                {(user.name || 'U').charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div className="profile-identity-text">
            <div className="profile-full-name">{user.name || 'Member'}</div>
            <div className="profile-identity-email">{user.email}</div>
            {user.phone && <div className="profile-identity-phone">{user.phone}</div>}
          </div>
        </div>

        <div className="profile-sidebar-details">
          {user.address && (
            <div className="profile-detail-row">
              <span className="profile-detail-label">Address</span>
              <span className="profile-detail-value">{user.address}</span>
            </div>
          )}
          {user.license_number && (
            <div className="profile-detail-row">
              <span className="profile-detail-label">License</span>
              <span className="profile-detail-value">{user.license_number}</span>
            </div>
          )}
          {user.license_expiry && (
            <div className="profile-detail-row">
              <span className="profile-detail-label">Expiry</span>
              <span className="profile-detail-value">{user.license_expiry}</span>
            </div>
          )}
          <div className="profile-detail-row">
            <span className="profile-detail-label">Role</span>
            <span className="profile-detail-value profile-detail-role">
              {user.role === 'admin' ? 'Administrator' : user.role === 'gestionnaire' ? 'Gestionnaire' : 'Client'}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="profile-sidebar-btn-reservations"
          onClick={() => {
            onClose();
            onOpenUserPortal();
          }}
        >
          <span>My Reservations</span>
          <IconArrowRight size={15} />
        </button>

        <button
          type="button"
          className="profile-sidebar-signout"
          onClick={() => {
            onClose();
            onLogout();
          }}
        >
          Sign Out
        </button>
      </aside>
    </>
  );
}
