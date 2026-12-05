import { IconCheck, IconClose, IconFile, IconUpload, IconUser } from '../../components/common/Icons';

export default function ProfileTab({
  profileData,
  setProfileData,
  licenseFile,
  licenseUploaded,
  onFileUpload,
  onRemoveLicense,
  onSaveProfile,
  saving,
  saveSuccess,
  saveError,
}) {
  return (
    <>
      {/* Driver's License Document Section */}
      <section className="panel-card">
        <div className="panel-header-row">
          <div className="panel-title">
            <IconFile size={20} color="#090a0f" />
            <span>Driver&apos;s License Document (Mandatory for Rentals)</span>
          </div>
          <span className="panel-tag">
            {licenseUploaded ? 'Document Attached' : 'Action Required'}
          </span>
        </div>

        <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '20px', lineHeight: 1.6 }}>
          To reserve vehicles without manual office delays, please upload a clear scan or photograph of your valid driver&apos;s license (front and back or PDF). The agency concierge will review this before confirming your booking.
        </p>

        {licenseUploaded && licenseFile ? (
          <div className="uploaded-file-banner">
            <div className="file-info-group">
              <IconFile size={24} color="#059669" />
              <div>
                <div className="file-name-text">{licenseFile.name}</div>
                <div className="file-size-text">
                  {licenseFile.type} • {licenseFile.size} • Attached &amp; Ready for Review
                </div>
              </div>
            </div>
            <button type="button" className="btn-remove-doc" onClick={onRemoveLicense}>
              <span>Replace Document</span>
            </button>
          </div>
        ) : (
          <div className="license-upload-zone">
            <input
              type="file"
              accept=".pdf,image/jpeg,image/png,image/webp"
              className="file-hidden-input"
              onChange={onFileUpload}
            />
            <div className="upload-icon-circle">
              <IconUpload size={24} />
            </div>
            <h4 className="upload-zone-title">Upload Driver&apos;s License Scan</h4>
            <p className="upload-zone-desc">
              Click here to select a file or drag and drop. Supported formats: <strong>PDF, JPG, PNG</strong> (up to 10MB).
            </p>
          </div>
        )}
      </section>

      {/* Profile & Contact Details Form */}
      <section className="panel-card">
        <div className="panel-header-row">
          <div className="panel-title">
            <IconUser size={20} color="#090a0f" />
            <span>Driver Identification Details</span>
          </div>
          <span className="panel-tag">Official Record</span>
        </div>

        <form onSubmit={onSaveProfile}>
          <div className="portal-form-grid">
            <div>
              <label className="portal-label">Full Legal Name</label>
              <input
                type="text"
                required
                className="portal-input"
                placeholder="e.g. Jean Dupont"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="portal-label">Email Address</label>
              <input
                type="email"
                required
                disabled
                className="portal-input"
                value={profileData.email}
                style={{ background: '#f8fafc', color: '#94a3b8', borderColor: '#e2e8f0', cursor: 'not-allowed' }}
              />
            </div>
          </div>

          <div className="portal-form-grid">
            <div>
              <label className="portal-label">Mobile Phone / WhatsApp</label>
              <input
                type="tel"
                required
                className="portal-input"
                placeholder="+212 6 00 00 00 00"
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="portal-label">National ID / Passport Number</label>
              <input
                type="text"
                className="portal-input"
                placeholder="e.g. MR-94827104"
                value={profileData.nationalId}
                onChange={(e) => setProfileData({ ...profileData, nationalId: e.target.value })}
              />
            </div>
          </div>

          <div className="portal-form-grid">
            <div>
              <label className="portal-label">Driver License Reference</label>
              <input
                type="text"
                required
                className="portal-input"
                placeholder="e.g. DL-7729-ESSAOUIRA"
                value={profileData.licenseNumber}
                onChange={(e) => setProfileData({ ...profileData, licenseNumber: e.target.value })}
              />
            </div>
            <div>
              <label className="portal-label">License Expiry Date</label>
              <input
                type="date"
                required
                className="portal-input"
                value={profileData.licenseExpiry}
                onChange={(e) => setProfileData({ ...profileData, licenseExpiry: e.target.value })}
              />
            </div>
          </div>

          <div style={{ marginBottom: '22px' }}>
            <label className="portal-label">Residential Address</label>
            <input
              type="text"
              className="portal-input"
              placeholder="e.g. 14 Avenue Foch, ESSAOUIRA, MAROC"
              value={profileData.address}
              onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button type="submit" className="btn-save-profile" disabled={saving}>
              <IconCheck size={16} />
              <span>{saving ? 'Saving...' : 'Save Driver Profile'}</span>
            </button>

            {saveSuccess && (
              <span
                className="save-toast-msg"
                style={{
                  background: '#f0fdf4',
                  color: '#15803d',
                  border: '1px solid #bbf7d0',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginLeft: '14px',
                }}
              >
                <IconCheck size={16} color="#15803d" />
                <span>Profile &amp; documents verified and saved!</span>
              </span>
            )}

            {saveError && (
              <span
                className="save-toast-msg"
                style={{
                  background: '#fef2f2',
                  color: '#b91c1c',
                  border: '1px solid #fecaca',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginLeft: '14px',
                }}
              >
                <IconClose size={16} color="#b91c1c" />
                <span>{saveError}</span>
              </span>
            )}
          </div>
        </form>
      </section>
    </>
  );
}
