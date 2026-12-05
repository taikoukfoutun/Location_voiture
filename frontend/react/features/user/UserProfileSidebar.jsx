import { useRef } from 'react';
import { IconCamera } from '../../components/common/Icons';

export default function UserProfileSidebar({
  name,
  email,
  avatarPreview,
  profileCompletion,
  totalBookings,
  activeCount,
  onAvatarChange,
}) {
  const avatarInputRef = useRef(null);
  const initial = name ? name.charAt(0).toUpperCase() : 'U';

  return (
    <aside className="profile-sidebar-card">
      <div className="avatar-upload-wrapper">
        {avatarPreview ? (
          <img src={avatarPreview} alt={name} className="customer-avatar-large" />
        ) : (
          <div className="customer-avatar-large">{initial}</div>
        )}
        <button
          type="button"
          className="avatar-camera-btn"
          title="Upload Profile Picture"
          onClick={() => avatarInputRef.current?.click()}
        >
          <IconCamera size={16} />
        </button>
        <input
          ref={avatarInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={onAvatarChange}
        />
      </div>

      <h3 className="profile-name">{name}</h3>
      <p className="profile-email">{email}</p>

      {/* Profile Completion Meter */}
      <div className="profile-meter-box">
        <div className="meter-header">
          <span className="meter-title">Driver Verification</span>
          <span className="meter-percent">{profileCompletion}%</span>
        </div>
        <div className="meter-track">
          <div
            className={`meter-bar ${profileCompletion === 100 ? 'complete' : ''}`}
            style={{ width: `${profileCompletion}%` }}
          />
        </div>
        <p className="meter-tip">
          {profileCompletion === 100
            ? '✓ Verified & ready to reserve any luxury vehicle instantly.'
            : 'Add your profile picture, phone & driver license scan to unlock instant rentals.'}
        </p>
      </div>

      <div className="profile-quick-stats">
        <div className="quick-stat-item">
          <div className="stat-number">{totalBookings}</div>
          <div className="stat-label">Total Bookings</div>
        </div>
        <div className="quick-stat-item">
          <div className="stat-number" style={{ color: activeCount > 0 ? '#10b981' : '#090a0f' }}>
            {activeCount}
          </div>
          <div className="stat-label">Active Rentals</div>
        </div>
      </div>
    </aside>
  );
}
