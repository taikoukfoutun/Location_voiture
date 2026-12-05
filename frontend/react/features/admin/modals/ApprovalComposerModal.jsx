import { IconCalendar, IconCheck, IconClose, IconShield } from '../../../components/common/Icons';

export default function ApprovalComposerModal({
  reservation,
  pickupDate,
  setPickupDate,
  pickupTime,
  setPickupTime,
  pickupLocation,
  setPickupLocation,
  approvalMessage,
  setApprovalMessage,
  statusActionLoading,
  onClose,
  onSubmit,
}) {
  if (!reservation) return null;

  const formattedTotal = Number(reservation.total_price || 0).toFixed(2);

  const applyQuickTime = (timeVal) => {
    setPickupTime(timeVal);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="issue-modal-box" style={{ maxWidth: '620px' }} onClick={(e) => e.stopPropagation()}>
        <div className="issue-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="issue-badge-icon" style={{ background: '#ecfdf5', borderColor: '#a7f3d0' }}>
              <IconCheck size={22} color="#059669" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.3px', margin: 0 }}>
                Approve &amp; Send Pickup Instructions
              </h2>
              <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                Reservation #{reservation.id} • Client pays ${formattedTotal} directly at the agency
              </p>
            </div>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <IconClose size={16} />
          </button>
        </div>

        <div className="issue-context-strip">
          <div>
            <strong style={{ color: '#0f172a' }}>Driver:</strong> {reservation.driver_name || 'Customer'}
          </div>
          <div>
            <strong style={{ color: '#0f172a' }}>Vehicle:</strong> {reservation.car?.brand} {reservation.car?.model}
          </div>
          <div>
            <strong style={{ color: '#0f172a' }}>Due on Arrival:</strong> ${formattedTotal}
          </div>
        </div>

        <form onSubmit={onSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#334155',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '6px',
                }}
              >
                Arrival Date *
              </label>
              <input
                type="date"
                required
                className="issue-textarea"
                style={{ padding: '10px 12px', minHeight: 'auto' }}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#334155',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '6px',
                }}
              >
                Exact Arrival Time *
              </label>
              <input
                type="time"
                required
                className="issue-textarea"
                style={{ padding: '10px 12px', minHeight: 'auto' }}
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <IconCalendar size={13} /> Quick Slots:
            </span>
            {['09:00', '10:30', '14:00', '16:30'].map((slot) => (
              <button
                key={slot}
                type="button"
                className={`res-filter-pill ${pickupTime === slot ? 'active' : ''}`}
                style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                onClick={() => applyQuickTime(slot)}
              >
                {slot}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#334155',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '6px',
              }}
            >
              Agency Pickup Location *
            </label>
            <input
              type="text"
              required
              className="issue-textarea"
              style={{ padding: '10px 12px', minHeight: 'auto' }}
              placeholder="e.g. Boulevard de la Corniche, Marina Bay, Agency Hub"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '10px' }}>
            <label className="form-label" style={{ fontWeight: 700, color: '#0f172a' }}>
              Reply Message Shown in Client&apos;s &quot;My Reservations&quot; *
            </label>
            <textarea
              rows="4"
              required
              className="issue-textarea"
              placeholder="Write instructions for the client: when to come, where to check in, required original ID/license, and direct payment amount..."
              value={approvalMessage}
              onChange={(e) => setApprovalMessage(e.target.value)}
            />
          </div>

          <div className="issue-helper-box" style={{ background: '#ecfdf5', borderColor: '#a7f3d0', color: '#065f46' }}>
            <IconShield size={16} color="#059669" />
            <span>
              The client will see your reply, exact appointment date/time, and the ${formattedTotal} due directly at the
              agency in their &quot;My Reservations&quot; portal.
            </span>
          </div>

          <div className="modal-actions" style={{ marginTop: '14px' }}>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="action-delete-btn"
              style={{
                padding: '11px 24px',
                border: 'none',
                fontWeight: 700,
                background: '#059669',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
              disabled={statusActionLoading}
            >
              <IconCheck size={15} color="#ffffff" />
              <span>{statusActionLoading ? 'Approving...' : 'Approve & Send Reply'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
