import { useState, useMemo } from 'react';
import { createReservation } from '../../../api/reservationsApi';
import defaultCarBg from '../../../assets/luxury_coastal_car.jpg';
import { IconArrowRight, IconCheck, IconClose, IconIdBadge } from '../../../components/common/Icons';

export default function BookingModal({ car, user, onClose, onOpenUserPortal }) {
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    startDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    endDate: new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0],
    pickupLocation: 'Main City Center Agency',
    licenseNumber: '',
  });

  const rentalDays = useMemo(() => {
    if (!bookingForm.startDate || !bookingForm.endDate) return 1;
    const start = new Date(bookingForm.startDate);
    const end = new Date(bookingForm.endDate);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [bookingForm.startDate, bookingForm.endDate]);

  const estimatedTotal = useMemo(() => {
    if (!car) return 0;
    return Number(car.daily_rate) * rentalDays;
  }, [car, rentalDays]);

  if (!car || !user) return null;

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setSubmittingBooking(true);
    setBookingError('');
    try {
      await createReservation({
        user_id: user.id,
        car_id: car.id,
        start_date: bookingForm.startDate,
        end_date: bookingForm.endDate,
        total_price: estimatedTotal,
        pickup_location: bookingForm.pickupLocation,
        driver_name: user.name,
        driver_email: user.email,
        driver_phone: user.phone,
        driver_license_number: bookingForm.licenseNumber || user.license_number,
        driver_avatar: user.avatar,
        driver_license_doc: user.license_document,
      });
      setBookingConfirmed(true);
    } catch (err) {
      setBookingError(err.message || 'Failed to submit reservation.');
    } finally {
      setSubmittingBooking(false);
    }
  };

  return (
    <div className="modal-backdrop-blur" onClick={onClose}>
      <div className="modal-window modal-window-lg" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-x" onClick={onClose}>
          <IconClose size={16} />
        </button>

        <div className="booking-modal-body">
          <div className="booking-header">
            <img
              src={car.image || defaultCarBg}
              alt={car.model}
              className="booking-car-thumb"
              onError={(e) => {
                e.target.src = defaultCarBg;
              }}
            />
            <div className="booking-car-info">
              <h4>
                Reserve {car.brand} {car.model}
              </h4>
              <p>
                {car.category} • {car.transmission} • {car.fuel_type}
              </p>
            </div>
            <div className="booking-price-pill">
              <div className="booking-rate-num">${Number(car.daily_rate).toFixed(0)}</div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>per 24-hour day</span>
            </div>
          </div>

          {bookingConfirmed ? (
            <div
              style={{
                padding: '40px 24px',
                textAlign: 'center',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: '#dcfce7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <IconCheck size={30} color="#16a34a" />
                </div>
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#090a0f', marginBottom: '8px' }}>
                Reservation Submitted for Concierge Review
              </h3>
              <p
                style={{
                  fontSize: '0.92rem',
                  color: '#475569',
                  maxWidth: '480px',
                  margin: '0 auto 18px auto',
                  lineHeight: 1.6,
                }}
              >
                Your reservation for the <strong>{car.brand} {car.model}</strong> has been transmitted. The agency
                gestionnaire will inspect your driver documents and approve the vehicle for handover.
              </p>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#fffbeb',
                  border: '1px solid #fde68a',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  color: '#b45309',
                  fontWeight: 700,
                  marginBottom: '24px',
                }}
              >
                <span>● Status: Pending Concierge Verification</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                <button
                  type="button"
                  style={{
                    background: '#090a0f',
                    color: '#ffffff',
                    border: 'none',
                    padding: '11px 22px',
                    borderRadius: '10px',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    setBookingConfirmed(false);
                    onClose();
                    onOpenUserPortal();
                  }}
                >
                  Track in My Reservations
                </button>

                <button
                  type="button"
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    color: '#090a0f',
                    padding: '11px 20px',
                    borderRadius: '10px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    setBookingConfirmed(false);
                    onClose();
                  }}
                >
                  Back to Fleet
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit}>
              <div className="booking-form-grid">
                <div>
                  <label className="contact-label">Handover Start Date</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="contact-field"
                    value={bookingForm.startDate}
                    onChange={(e) => setBookingForm({ ...bookingForm, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="contact-label">Return Repatriation Date</label>
                  <input
                    type="date"
                    required
                    min={bookingForm.startDate || new Date().toISOString().split('T')[0]}
                    className="contact-field"
                    value={bookingForm.endDate}
                    onChange={(e) => setBookingForm({ ...bookingForm, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="booking-form-grid">
                <div>
                  <label className="contact-label">Pickup &amp; Handover Location</label>
                  <select
                    className="contact-field"
                    value={bookingForm.pickupLocation}
                    onChange={(e) => setBookingForm({ ...bookingForm, pickupLocation: e.target.value })}
                  >
                    <option value="Main City Center Agency">Main City Center Agency Hub</option>
                    <option value="Airport Terminal 1 VIP Handover">Airport Terminal 1 VIP Handover</option>
                    <option value="Airport Terminal 2 VIP Handover">Airport Terminal 2 VIP Handover</option>
                    <option value="Doorstep Hotel / Residence Delivery">Doorstep Hotel / Residence Delivery</option>
                  </select>
                </div>

                <div>
                  <label className="contact-label">Driver&apos;s License Number</label>
                  <input
                    type="text"
                    required
                    placeholder="Driver licence reference (e.g. MC-98240-B)"
                    className="contact-field"
                    value={bookingForm.licenseNumber}
                    onChange={(e) => setBookingForm({ ...bookingForm, licenseNumber: e.target.value })}
                  />
                </div>
              </div>

              {/* Driver's License Document Notice */}
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '12px',
                  padding: '16px 20px',
                  marginBottom: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: '#ffffff',
                    border: '1px solid var(--border-medium)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#090a0f',
                  }}
                >
                  <IconIdBadge size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#090a0f' }}>
                    Driver License Document Verification
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Manage your PDF/photo driver credentials anytime in your <strong>Customer Portal</strong>.
                  </div>
                </div>
                <button
                  type="button"
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border-medium)',
                    color: '#090a0f',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    onClose();
                    onOpenUserPortal();
                  }}
                >
                  Open Portal
                </button>
              </div>

              {/* Cost Summary Box */}
              <div className="booking-summary-box">
                <div className="summary-row">
                  <span>Daily Rate</span>
                  <span>${Number(car.daily_rate).toFixed(0)} / day</span>
                </div>
                <div className="summary-row">
                  <span>Rental Duration</span>
                  <span>
                    {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Comprehensive Insurance &amp; 24/7 Roadside</span>
                  <span style={{ color: '#16a34a', fontWeight: 600 }}>Included (Complimentary)</span>
                </div>
                <div className="summary-row total-row">
                  <span>Estimated Total</span>
                  <span style={{ color: '#090a0f', fontFamily: 'Space Grotesk, sans-serif' }}>
                    ${estimatedTotal.toFixed(0)}
                  </span>
                </div>
              </div>

              {bookingError && (
                <div
                  style={{
                    padding: '12px 16px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    borderRadius: '10px',
                    color: '#dc2626',
                    fontSize: '0.85rem',
                    marginBottom: '16px',
                  }}
                >
                  {bookingError}
                </div>
              )}

              <button type="submit" className="btn-confirm-rental" disabled={submittingBooking}>
                <span>
                  {submittingBooking
                    ? 'Transmitting Reservation to Concierge...'
                    : `Confirm & Place Rental Reservation ($${estimatedTotal.toFixed(0)})`}
                </span>
                <IconArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
