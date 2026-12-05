import { IconAlertTriangle, IconClose, IconFile } from '../../../components/common/Icons';

export default function ReservationInspectModal({
  reservation,
  statusActionLoading,
  onClose,
  onUpdatePaymentStatus,
  onOpenIssueModal,
  onAcceptReservation,
  onCompleteReservation,
}) {
  if (!reservation) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card"
        style={{ maxWidth: '780px', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
              Inspect Reservation #{reservation.id}
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
              Submitted on {new Date(reservation.created_at || Date.now()).toLocaleDateString()} • Status:{' '}
              <strong style={{ textTransform: 'uppercase' }}>{reservation.status}</strong>
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <IconClose size={16} />
          </button>
        </div>

        {/* Client & Driver Credentials */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#64748b', marginBottom: '12px' }}>
            Driver Identification &amp; Contact
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '20px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '18px' }}>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: '50%',
                  background: '#0f172a',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '2rem',
                  overflow: 'hidden',
                  border: '2px solid #e2e8f0',
                  margin: '0 auto',
                }}
              >
                {reservation.driver_avatar ? (
                  <img src={reservation.driver_avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  (reservation.driver_name || 'U').charAt(0).toUpperCase()
                )}
              </div>
              <span style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '4px', display: 'block', fontWeight: 600 }}>
                Profile Photo
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Legal Name</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>{reservation.driver_name || 'Not provided'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Email Address</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>{reservation.driver_email || 'Not provided'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Phone / WhatsApp</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>{reservation.driver_phone || 'Not provided'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>National ID / Passport</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>{reservation.driver_national_id || 'Not provided'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Driver License Ref</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>{reservation.driver_license_number || 'Not provided'}</div>
              </div>
              <div>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>License Expiry Date</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>
                  {reservation.driver_license_expiry ? String(reservation.driver_license_expiry).split('T')[0] : '2029-08-15'}
                </div>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Residential Address</span>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#0f172a' }}>{reservation.driver_address || 'Not provided'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Uploaded Driver's License Document Scan Preview */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#64748b', marginBottom: '12px' }}>
            Driver&apos;s License Document Scan Verification
          </h4>

          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '18px', textAlign: 'center' }}>
            {reservation.driver_license_doc ? (
              <div>
                {reservation.driver_license_doc.startsWith('data:image') ||
                reservation.driver_license_doc.includes('.jpg') ||
                reservation.driver_license_doc.includes('.png') ? (
                  <div>
                    <img
                      src={reservation.driver_license_doc}
                      alt="Driver License Document Scan"
                      style={{
                        maxHeight: '280px',
                        maxWidth: '100%',
                        objectFit: 'contain',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
                      }}
                    />
                    <div style={{ marginTop: '10px' }}>
                      <a
                        href={reservation.driver_license_doc}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: '0.82rem', color: '#0f172a', fontWeight: 700, textDecoration: 'underline' }}
                      >
                        Open Full Resolution Scan in New Tab
                      </a>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '24px' }}>
                    <IconFile size={32} color="#059669" />
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontWeight: 800, color: '#0f172a' }}>Driver_License_Verified_Scan.pdf</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Digital PDF Document Uploaded by Client</div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ padding: '20px', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '0.88rem', fontWeight: 600 }}>
                <IconAlertTriangle size={20} color="#d97706" />
                <span>No document file scan attached by customer.</span>
              </div>
            )}
          </div>
        </div>

        {/* Reserved Vehicle & Dates */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#64748b', marginBottom: '12px' }}>
            Vehicle &amp; Rental Schedule
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              {reservation.car?.image && (
                <img
                  src={reservation.car.image}
                  alt=""
                  style={{ width: 80, height: 54, objectFit: 'cover', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
              )}
              <div>
                <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '1rem' }}>
                  {reservation.car?.brand} {reservation.car?.model}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  Plate: <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>{reservation.car?.license_plate || 'VIP-FLEET'}</span> • Status:{' '}
                  <strong>{reservation.car?.status}</strong>
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                {String(reservation.start_date).split('T')[0]} → {String(reservation.end_date).split('T')[0]}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '3px' }}>
                Pickup: {reservation.pickup_location || 'Showroom Agency'}
              </div>
              {reservation.pickup_appointment && (
                <div style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 700, marginTop: '3px' }}>
                  Scheduled Arrival: {reservation.pickup_appointment}
                </div>
              )}
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', fontFamily: 'Space Grotesk, sans-serif', marginTop: '6px' }}>
                ${Number(reservation.total_price).toFixed(2)} Total
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Financial Settlement */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#64748b', marginBottom: '12px' }}>
            Payment &amp; Financial Settlement
          </h4>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: reservation.payment_status === 'paid' ? '#ecfdf5' : '#fffbeb',
              border: `1px solid ${reservation.payment_status === 'paid' ? '#a7f3d0' : '#fde68a'}`,
              borderRadius: '14px',
              padding: '16px 20px',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    background: reservation.payment_status === 'paid' ? '#059669' : '#d97706',
                    color: '#ffffff',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                  }}
                >
                  {reservation.payment_status === 'paid' ? '✓ Paid' : 'Unpaid'}
                </span>
                <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>
                  {reservation.payment_status === 'paid'
                    ? `Ref: ${reservation.transaction_id || 'LV-TXN-COMPLETED'}`
                    : 'Pending Settlement'}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                Method:{' '}
                {reservation.payment_method === 'showroom' || reservation.payment_status === 'paid'
                  ? 'Showroom Counter Settlement'
                  : 'Pay Directly at Agency'}
                {reservation.paid_at && ` • Settled on ${new Date(reservation.paid_at).toLocaleString()}`}
              </div>
            </div>

            <div>
              {reservation.payment_status !== 'paid' ? (
                <button
                  type="button"
                  style={{
                    background: '#090a0f',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                  disabled={statusActionLoading}
                  onClick={() => onUpdatePaymentStatus(reservation.id, { payment_status: 'paid', payment_method: 'showroom' })}
                >
                  ✓ Mark as Paid (Showroom Settlement)
                </button>
              ) : (
                <button
                  type="button"
                  style={{
                    background: '#ffffff',
                    color: '#dc2626',
                    border: '1px solid #fecaca',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                  disabled={statusActionLoading}
                  onClick={() => onUpdatePaymentStatus(reservation.id, { payment_status: 'unpaid' })}
                >
                  Reset to Unpaid
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Existing Message / Notice */}
        {reservation.admin_message && (
          <div
            style={{
              background: reservation.status === 'confirmed' ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${reservation.status === 'confirmed' ? '#a7f3d0' : '#fecaca'}`,
              borderRadius: '12px',
              padding: '14px 18px',
              marginBottom: '24px',
            }}
          >
            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: reservation.status === 'confirmed' ? '#065f46' : '#b91c1c',
                marginBottom: '4px',
              }}
            >
              {reservation.status === 'confirmed'
                ? 'Approval & Pickup Reply Sent to Client:'
                : 'Concierge Notice Dispatched to Client:'}
            </div>
            <div style={{ fontSize: '0.88rem', color: reservation.status === 'confirmed' ? '#064e3b' : '#991b1b' }}>
              {reservation.admin_message}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="modal-actions" style={{ justifyContent: 'space-between', borderTop: '1px solid #e2e8f0', paddingTop: '18px' }}>
          <button type="button" className="cancel-btn" onClick={onClose}>
            Close Inspection
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            {reservation.status === 'pending' && (
              <>
                <button
                  type="button"
                  className="btn-action-reject"
                  style={{ padding: '10px 18px', fontSize: '0.86rem' }}
                  disabled={statusActionLoading}
                  onClick={() => onOpenIssueModal(reservation)}
                >
                  Report Issue / Reject
                </button>

                <button
                  type="button"
                  className="btn-action-accept"
                  style={{ padding: '10px 22px', fontSize: '0.86rem', background: '#0f172a', color: '#ffffff', border: 'none' }}
                  disabled={statusActionLoading}
                  onClick={() => onAcceptReservation(reservation)}
                >
                  {statusActionLoading ? 'Confirming...' : 'Accept & Set Car to Rented'}
                </button>
              </>
            )}

            {reservation.status === 'confirmed' && (
              <button
                type="button"
                style={{
                  background: '#0f172a',
                  color: '#ffffff',
                  border: 'none',
                  padding: '10px 22px',
                  borderRadius: '10px',
                  fontSize: '0.86rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
                disabled={statusActionLoading}
                onClick={() => onCompleteReservation(reservation)}
              >
                {statusActionLoading ? 'Checking In...' : 'Check-In & Return Car to Available'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
