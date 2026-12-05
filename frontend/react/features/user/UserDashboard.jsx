import { useState, useEffect, useMemo } from 'react';
import { getReservations } from '../../api/reservationsApi';
import { getUserProfile, updateUserProfile } from '../../api/usersApi';
import { compressImageFile } from '../../utils/imageUtils';
import { IconArrowLeft, IconCar, IconIdBadge, IconUser } from '../../components/common/Icons';
import UserProfileSidebar from './UserProfileSidebar';
import ProfileTab from './ProfileTab';
import ReservationsTab from './ReservationsTab';
import ReceiptModal from './ReceiptModal';
import '../../styles/userDashboard.css';

export default function UserDashboard({ user, onLogout, onBackToFleet, onUpdateUser }) {
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'reservations'

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    nationalId: user?.national_id || '',
    licenseNumber: user?.license_number || '',
    licenseExpiry: user?.license_expiry ? String(user.license_expiry).split('T')[0] : '',
    address: user?.address || '',
    avatar: user?.avatar || null,
    license_document: user?.license_document || null,
  });

  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || null);
  const [licenseFile, setLicenseFile] = useState(
    user?.license_document || user?.license_uploaded
      ? { name: 'Verified_Driver_License_Doc.pdf', size: '1.2 MB', type: 'Validated Document' }
      : null,
  );
  const [licenseUploaded, setLicenseUploaded] = useState(Boolean(user?.license_uploaded || user?.license_document));
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  // Reservations & Receipt State
  const [reservations, setReservations] = useState([]);
  const [loadingReservations, setLoadingReservations] = useState(false);
  const [receiptModalReservation, setReceiptModalReservation] = useState(null);

  // Sync fresh profile from backend on mount
  useEffect(() => {
    if (user?.id) {
      getUserProfile(user.id)
        .then((fresh) => {
          if (fresh) {
            setProfileData({
              name: fresh.name || user?.name || '',
              email: fresh.email || user?.email || '',
              phone: fresh.phone || '',
              nationalId: fresh.national_id || '',
              licenseNumber: fresh.license_number || '',
              licenseExpiry: fresh.license_expiry ? String(fresh.license_expiry).split('T')[0] : '',
              address: fresh.address || '',
              avatar: fresh.avatar || null,
              license_document: fresh.license_document || null,
            });
            if (fresh.avatar) setAvatarPreview(fresh.avatar);
            if (fresh.license_document || fresh.license_uploaded) {
              setLicenseUploaded(true);
              setLicenseFile({
                name: 'Driver_License_Document',
                size: 'Verified Scan',
                type: 'Attached Document',
              });
            }
          }
        })
        .catch((e) => console.warn('Sync profile error:', e));
    }
  }, [user?.id, user?.name, user?.email]);

  const fetchMyReservations = async () => {
    if (!user?.id) return;
    setLoadingReservations(true);
    try {
      const res = await getReservations({ user_id: user.id });
      setReservations(res.data || []);
    } catch {
      // Handled
    } finally {
      setLoadingReservations(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchMyReservations();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImageFile(file, 400, 400, 0.85);
        setAvatarPreview(compressed);
        setProfileData((prev) => ({ ...prev, avatar: compressed }));
      } catch (err) {
        console.error('Avatar load error:', err);
      }
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImageFile(file, 1000, 1000, 0.75);
        setLicenseFile({
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          type: file.type.includes('pdf') ? 'PDF Document' : 'Image Scan',
          dataUrl: compressed,
        });
        setLicenseUploaded(true);
        setProfileData((prev) => ({ ...prev, license_document: compressed }));
      } catch (err) {
        console.error('File load error:', err);
      }
    }
  };

  const profileCompletion = useMemo(() => {
    let score = 0;
    if (avatarPreview || profileData.avatar) score += 20;
    if (profileData.name && profileData.name.trim().length > 2) score += 20;
    if (profileData.phone && profileData.phone.trim().length > 5) score += 20;
    if (profileData.licenseNumber && profileData.licenseNumber.trim().length > 2) score += 20;
    if (licenseUploaded || profileData.license_document) score += 20;
    return score;
  }, [
    avatarPreview,
    profileData.avatar,
    profileData.name,
    profileData.phone,
    profileData.licenseNumber,
    licenseUploaded,
    profileData.license_document,
  ]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveError('');
    setSaveSuccess(false);

    try {
      if (!user?.id) {
        throw new Error('User session not found. Please log in.');
      }

      const payload = {
        name: profileData.name,
        phone: profileData.phone,
        national_id: profileData.nationalId,
        license_number: profileData.licenseNumber,
        license_expiry: profileData.licenseExpiry,
        address: profileData.address,
        avatar: profileData.avatar,
        license_document: profileData.license_document,
        license_uploaded: Boolean(licenseUploaded || profileData.license_document),
      };

      const result = await updateUserProfile(user.id, payload);
      const updatedUser = result.user || { ...user, ...payload };

      if (onUpdateUser) {
        onUpdateUser(updatedUser);
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      console.error('Save profile error:', err);
      setSaveError(err.message || 'Failed to save profile. Please check your network and try again.');
    } finally {
      setSaving(false);
    }
  };

  const activeCount = reservations.filter((r) => r.status === 'confirmed').length;

  return (
    <>
      <div className="user-portal-container">
        {/* Navigation Bar */}
        <header className="portal-nav-bar">
          <div className="portal-brand">
            <div className="portal-brand-icon">
              <IconIdBadge size={22} />
            </div>
            <div className="portal-brand-text">
              <h2>Customer Driver Hub</h2>
              <span>Profile, Documents &amp; Fleet Reservations</span>
            </div>
          </div>

          <div className="portal-nav-actions">
            <button type="button" className="btn-back-fleet" onClick={onBackToFleet}>
              <IconArrowLeft size={15} strokeWidth={2.5} />
              <span>Back to Fleet Showcase</span>
            </button>

            <button type="button" className="btn-portal-signout" onClick={onLogout}>
              Sign Out
            </button>
          </div>
        </header>

        {/* Layout Grid */}
        <div className="portal-layout-grid">
          <UserProfileSidebar
            name={profileData.name}
            email={profileData.email}
            avatarPreview={avatarPreview}
            profileCompletion={profileCompletion}
            totalBookings={reservations.length}
            activeCount={activeCount}
            onAvatarChange={handleAvatarChange}
          />

          {/* Main Content Panels */}
          <main className="portal-main-panel">
            <nav className="portal-tabs-nav">
              <button
                type="button"
                className={`portal-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <IconUser size={16} />
                <span>Driver Profile &amp; Credentials</span>
              </button>

              <button
                type="button"
                className={`portal-tab-btn ${activeTab === 'reservations' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('reservations');
                  fetchMyReservations();
                }}
              >
                <IconCar size={16} />
                <span>My Reservations</span>
                {reservations.length > 0 && (
                  <span className="portal-tab-count">{reservations.length}</span>
                )}
              </button>
            </nav>

            {activeTab === 'profile' && (
              <ProfileTab
                profileData={profileData}
                setProfileData={setProfileData}
                licenseFile={licenseFile}
                licenseUploaded={licenseUploaded}
                onFileUpload={handleFileUpload}
                onRemoveLicense={() => {
                  setLicenseFile(null);
                  setLicenseUploaded(false);
                  setProfileData((prev) => ({ ...prev, license_document: null }));
                }}
                onSaveProfile={handleSaveProfile}
                saving={saving}
                saveSuccess={saveSuccess}
                saveError={saveError}
              />
            )}

            {activeTab === 'reservations' && (
              <ReservationsTab
                reservations={reservations}
                loadingReservations={loadingReservations}
                driverFallbackName={profileData.name}
                onBackToFleet={onBackToFleet}
                onSwitchToProfile={() => setActiveTab('profile')}
                onOpenReceipt={setReceiptModalReservation}
              />
            )}
          </main>
        </div>
      </div>

      <ReceiptModal
        reservation={receiptModalReservation}
        user={user}
        onClose={() => setReceiptModalReservation(null)}
      />
    </>
  );
}
