import {
  IconAlert,
  IconCalendar,
  IconCar,
  IconCheck,
  IconClock,
  IconCreditCard,
  IconPin,
  IconReceipt,
} from '../../components/common/Icons';

export default function ReservationsTab({
  reservations,
  loadingReservations,
  driverFallbackName,
  onBackToFleet,
  onSwitchToProfile,
  onOpenReceipt,
}) {
  return (
    <section className="panel-card">
      <div className="panel-header-row">
        <div className="panel-title">
          <IconCar size={20} color="#090a0f" />
          <span>My Vehicle Reservations &amp; Rental Status</span>
        </div>
        <span className="panel-tag">Direct Agency Payment</span>
      </div>

      {loadingReservations ? (
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Loading your bookings...</p>
      ) : reservations.length === 0 ? (
        <div className="empty-res-box">
          <div className="empty-res-icon">
            <IconCar size={28} />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#090a0f', marginBottom: '8px' }}>
            No Reservations Yet
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#64748b', maxWidth: '420px', margin: '0 auto 20px auto', lineHeight: 1.6 }}>
            You haven&apos;t booked any vehicles yet. Explore our prestige fleet and reserve your preferred model.
          </p>
          <button type="button" className="btn-back-fleet" onClick={onBackToFleet}>
            Browse Available Fleet
          </button>
        </div>
      ) : (
        <div className="reservations-list-wrap">
          {reservations.map((res) => {
            const car = res.car || {};
            const isPending = res.status === 'pending';
            const isConfirmed = res.status === 'confirmed';
            const isRejected = res.status === 'rejected';
            const isCompleted = res.status === 'completed';
            const isPaid = res.payment_status === 'paid';

            return (
              <div key={res.id} className="reservation-card">
                <div className="res-card-top">
                  <div className="res-car-info">
                    {car.image && <img src={car.image} alt={car.model} className="res-car-thumb" />}
                    <div>
                      <h4 className="res-car-name">
                        {car.brand} {car.model}
                      </h4>
                      <div className="res-car-meta">
                        <span>Plate: {car.license_plate || 'VIP-FLEET'}</span>
                        <span>•</span>
                        <span>${Number(res.total_price).toFixed(2)} Total</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className={`res-status-pill ${res.status}`}>
                      {isPending && '🟡 Pending Concierge Review'}
                      {isConfirmed && '🟢 Approved & Ready for Pickup'}
                      {isRejected && '🔴 Action Required'}
                      {isCompleted && '⚪ Rental Completed'}
                    </span>
                  </div>
                </div>

                {/* Issue Alert Banner if Gestionnaire flagged something */}
                {isRejected && res.admin_message && (
                  <div className="res-issue-banner">
                    <IconAlert size={20} color="#dc2626" />
                    <div style={{ flex: 1 }}>
                      <div className="res-issue-title">Notice from Agency Concierge:</div>
                      <div className="res-issue-msg">{res.admin_message}</div>
                      <button
                        type="button"
                        style={{
                          marginTop: '10px',
                          background: '#090a0f',
                          color: '#ffffff',
                          border: 'none',
                          padding: '7px 16px',
                          borderRadius: '8px',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                        onClick={onSwitchToProfile}
                      >
                        Update Profile &amp; Documents
                      </button>
                    </div>
                  </div>
                )}

                {/* Approved Reply + Pickup & Direct Payment Details */}
                {isConfirmed && (
                  <div
                    style={{
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      borderRadius: '14px',
                      padding: '18px 20px',
                      color: '#065f46',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '8px',
                        marginBottom: '12px',
                      }}
                    >
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', fontWeight: 800 }}>
                        <IconCheck size={17} color="#059669" />
                        <span>Reservation Approved — Pickup &amp; Direct Payment Instructions</span>
                      </div>
                      {res.approved_at && (
                        <span style={{ fontSize: '0.75rem', color: '#047857', fontWeight: 600 }}>
                          Approved on {new Date(res.approved_at).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                        gap: '10px',
                        marginBottom: '14px',
                      }}
                    >
                      <div style={{ background: '#ffffff', border: '1px solid #d1fae5', borderRadius: '10px', padding: '10px 14px' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#047857', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <IconClock size={13} /> Come On (Date &amp; Time)
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#090a0f', marginTop: '3px' }}>
                          {res.pickup_appointment || `${String(res.start_date).split('T')[0]} at 10:00`}
                        </div>
                      </div>

                      <div style={{ background: '#ffffff', border: '1px solid #d1fae5', borderRadius: '10px', padding: '10px 14px' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#047857', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <IconPin size={13} /> Agency Location
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#090a0f', marginTop: '3px' }}>
                          {res.pickup_location || 'Main Showroom Agency'}
                        </div>
                      </div>

                      <div style={{ background: '#ffffff', border: '1px solid #d1fae5', borderRadius: '10px', padding: '10px 14px' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#047857', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <IconCreditCard size={13} /> Pay at Desk
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#090a0f', marginTop: '3px' }}>
                          {isPaid ? 'Paid at Showroom' : `$${Number(res.total_price).toFixed(2)} (Direct on arrival)`}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        background: '#ffffff',
                        border: '1px solid #d1fae5',
                        borderLeft: '4px solid #059669',
                        borderRadius: '8px',
                        padding: '12px 14px',
                        fontSize: '0.86rem',
                        lineHeight: 1.55,
                        color: '#064e3b',
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#047857', marginBottom: '4px' }}>
                        Reply from Agency Gestionnaire:
                      </div>
                      {res.admin_message ||
                        `Your reservation is approved. Please come to ${res.pickup_location || 'our agency showroom'} on ${res.pickup_appointment || String(res.start_date).split('T')[0]} with your original driver's license and ID to pay directly and collect your keys.`}
                    </div>
                  </div>
                )}

                {/* On-Site Payment Status Strip */}
                <div className={`res-payment-strip ${isPaid ? 'highlight-paid' : 'highlight-unpaid'}`}>
                  <div className="payment-strip-info">
                    <span className={`res-payment-badge ${isPaid ? 'paid' : 'unpaid'}`}>
                      {isPaid ? (
                        <>
                          <IconCheck size={13} /> Paid at Showroom
                        </>
                      ) : (
                        <>
                          <IconCalendar size={13} /> Pay Directly at Agency
                        </>
                      )}
                    </span>
                    <div>
                      <div className="payment-strip-title">
                        {isPaid
                          ? `Receipt Ref: ${res.transaction_id || 'LV-POS-SETTLED'}`
                          : isConfirmed
                            ? `Direct Payment Due at Pickup: $${Number(res.total_price).toFixed(2)}`
                            : isRejected
                              ? 'Reservation Requires Document Update'
                              : 'Pending Gestionnaire Approval'}
                      </div>
                      <div className="payment-strip-desc">
                        {isPaid
                          ? `Settled in person on ${res.paid_at ? new Date(res.paid_at).toLocaleDateString() : 'handover'}.`
                          : isConfirmed
                            ? 'No online payment needed — please pay directly at the agency desk upon arrival.'
                            : isRejected
                              ? 'Update your profile & driver documents as requested above, then submit a new reservation.'
                              : 'Once the gestionnaire verifies your details, you will receive your pickup time and instructions here.'}
                      </div>
                    </div>
                  </div>

                  {isPaid && (
                    <div>
                      <button type="button" className="btn-view-receipt" onClick={() => onOpenReceipt(res)}>
                        <IconReceipt size={15} />
                        <span>View Showroom Receipt</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="res-card-details-grid">
                  <div className="res-detail-item">
                    <span className="res-detail-label">Start Date</span>
                    <span className="res-detail-val">{String(res.start_date).split('T')[0]}</span>
                  </div>
                  <div className="res-detail-item">
                    <span className="res-detail-label">End Date</span>
                    <span className="res-detail-val">{String(res.end_date).split('T')[0]}</span>
                  </div>
                  <div className="res-detail-item">
                    <span className="res-detail-label">Handover Location</span>
                    <span className="res-detail-val">{res.pickup_location || 'Showroom Agency'}</span>
                  </div>
                  <div className="res-detail-item">
                    <span className="res-detail-label">Driver Assigned</span>
                    <span className="res-detail-val">{res.driver_name || driverFallbackName}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
