import { IconClose, IconExternalLink, IconMail, IconReply } from '../../../components/common/Icons';

export default function MessageInspectModal({
  message,
  replyText,
  setReplyText,
  msgActionLoading,
  onClose,
  onDelete,
  onSendReply,
}) {
  if (!message) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '680px', width: '92%' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: '12px',
                background: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              <IconMail size={20} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                Inquiry #{message.id}
              </h2>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '2px 0 0' }}>
                Submitted {new Date(message.created_at).toLocaleString()}
              </p>
            </div>
          </div>
          <button type="button" className="close-modal-btn" onClick={onClose}>
            <IconClose size={16} />
          </button>
        </div>

        {/* Full Inspection Card: Sender Details */}
        <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '16px 20px', marginBottom: '18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', fontSize: '0.86rem' }}>
            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '2px' }}>
                Client Name
              </span>
              <strong style={{ color: '#0f172a' }}>{message.name}</strong>
            </div>

            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '2px' }}>
                Email Address
              </span>
              <a href={`mailto:${message.email}`} style={{ color: '#2563eb', fontWeight: 600, textDecoration: 'none' }}>
                {message.email}
              </a>
            </div>

            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '2px' }}>
                Phone / WhatsApp
              </span>
              <span style={{ color: '#0f172a', fontWeight: 600 }}>{message.phone || 'Not provided'}</span>
            </div>

            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '2px' }}>
                Membership Status
              </span>
              {message.user_id ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 700, color: '#3730a3' }}>
                  ● Registered Member (#{message.user_id})
                </span>
              ) : (
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>Guest Visitor</span>
              )}
            </div>
          </div>

          <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid #e2e8f0' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '2px' }}>
              Inquiry Subject
            </span>
            <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.94rem' }}>
              {message.subject || 'Concierge Rental Inquiry'}
            </div>
          </div>
        </div>

        {/* Dedicated Message Quote Bubble */}
        <div style={{ marginBottom: '18px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', display: 'block', marginBottom: '6px' }}>
            Original Client Message
          </span>
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderLeft: '4px solid #0f172a',
              borderRadius: '0 12px 12px 0',
              padding: '16px 20px',
              color: '#1e293b',
              fontSize: '0.92rem',
              lineHeight: '1.65',
              whiteSpace: 'pre-wrap',
              boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
            }}
          >
            &quot;{message.message}&quot;
          </div>
        </div>

        {/* Direct Email Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '10px',
            marginBottom: '18px',
          }}
        >
          <div style={{ fontSize: '0.82rem', color: '#166534' }}>
            <strong>External Dispatch:</strong> Launch your preferred email software with pre-filled greeting and quote.
          </div>
          <a
            href={`mailto:${message.email}?subject=${encodeURIComponent(
              `Re: ${message.subject || 'Concierge Inquiry'} — Prestige Motors Concierge`,
            )}&body=${encodeURIComponent(
              `Dear ${message.name},\n\nThank you for contacting Prestige Motors Concierge Desk regarding "${message.subject || 'your inquiry'}".\n\nRegarding your request:\n> "${message.message}"\n\nOur concierge team is at your immediate service. Please let us know if you require bespoke tarmac delivery, special options, or customized handover.\n\nWarm regards,\nPrestige Motors Concierge Service\nBoulevard de la Corniche, Marina Bay\nTel: +33 (0) 1 42 68 55 00\nconcierge@prestige-motors.com`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '8px',
              background: '#15803d',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.8rem',
              textDecoration: 'none',
              flexShrink: 0,
              boxShadow: '0 2px 6px rgba(21, 128, 61, 0.2)',
            }}
          >
            <IconMail size={14} />
            <span>Open in Email Client (Mailto)</span>
            <IconExternalLink size={12} />
          </a>
        </div>

        {/* In-Dashboard Reply & Log Composer */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#0f172a' }}>
              In-Dashboard Reply &amp; Record Log
            </label>
            {message.replied_at && (
              <span style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 600 }}>
                ✓ Previously replied {new Date(message.replied_at).toLocaleString()}
              </span>
            )}
          </div>
          <textarea
            rows={4}
            className="issue-textarea"
            placeholder="Type the official concierge reply or internal resolution notes to store in this client inquiry file..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              fontSize: '0.88rem',
              fontFamily: 'inherit',
              color: '#0f172a',
              resize: 'vertical',
            }}
          />
        </div>

        <div className="modal-actions" style={{ justifyContent: 'space-between' }}>
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel &amp; Close
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              className="action-delete-btn"
              style={{
                padding: '10px 18px',
                background: '#fee2e2',
                color: '#b91c1c',
                border: '1px solid #fecaca',
                fontWeight: 700,
                borderRadius: '8px',
                cursor: 'pointer',
              }}
              onClick={() => onDelete(message)}
            >
              Delete Inquiry
            </button>

            <button
              type="button"
              style={{
                padding: '10px 22px',
                background: '#0f172a',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: replyText.trim() ? 'pointer' : 'not-allowed',
                opacity: replyText.trim() ? 1 : 0.6,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
              disabled={msgActionLoading || !replyText.trim()}
              onClick={onSendReply}
            >
              <IconReply size={15} />
              <span>{msgActionLoading ? 'Saving Reply...' : 'Send & Mark as Replied'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
