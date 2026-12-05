import { ISSUE_TEMPLATES } from '../constants';
import { IconAlertTriangle, IconClose, IconShield } from '../../../components/common/Icons';

export default function IssueComposerModal({
  reservation,
  issueMessageText,
  setIssueMessageText,
  selectedReasonKey,
  setSelectedReasonKey,
  statusActionLoading,
  onClose,
  onSubmit,
}) {
  if (!reservation) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="issue-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="issue-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="issue-badge-icon">
              <IconAlertTriangle size={22} color="#dc2626" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.3px', margin: 0 }}>
                Flag Document Issue
              </h2>
              <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                Reservation #{reservation.id} • Dispatched to Client Hub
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
            <strong style={{ color: '#0f172a' }}>Dates:</strong> {String(reservation.start_date).split('T')[0]} →{' '}
            {String(reservation.end_date).split('T')[0]}
          </div>
        </div>

        <form onSubmit={onSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#334155',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '8px',
              }}
            >
              Select Issue Reason (Quick Template)
            </label>
            <div className="issue-preset-grid">
              {ISSUE_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.key}
                  className={`issue-preset-card ${selectedReasonKey === tpl.key ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedReasonKey(tpl.key);
                    setIssueMessageText(tpl.text);
                  }}
                >
                  <div className="issue-preset-title">
                    <span style={{ color: selectedReasonKey === tpl.key ? '#0f172a' : '#94a3b8' }}>●</span>
                    <span>{tpl.title}</span>
                  </div>
                  <div className="issue-preset-desc">{tpl.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '8px' }}>
            <label className="form-label" style={{ fontWeight: 700, color: '#0f172a' }}>
              Feedback Message Dispatched to Client *
            </label>
            <textarea
              rows="4"
              required
              className="issue-textarea"
              placeholder="Describe the issue with documents or dates clearly so the client knows what to update..."
              value={issueMessageText}
              onChange={(e) => setIssueMessageText(e.target.value)}
            />
          </div>

          <div className="issue-helper-box">
            <IconShield size={16} color="#1d4ed8" />
            <span>
              The client will see this exact notice in their Driver Hub and can update their profile and documents directly.
            </span>
          </div>

          <div className="modal-actions" style={{ marginTop: '12px' }}>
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
                background: '#0f172a',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
              disabled={statusActionLoading}
            >
              <IconAlertTriangle size={15} color="#ffffff" />
              <span>{statusActionLoading ? 'Dispatching Notice...' : 'Send Notice & Flag Reservation'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
