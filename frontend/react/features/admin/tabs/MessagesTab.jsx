import { IconMail, IconSearch, IconTrash } from '../../../components/common/Icons';

export default function MessagesTab({
  messages,
  messagesLoading,
  msgFilter,
  setMsgFilter,
  msgSearch,
  setMsgSearch,
  msgCounts,
  onLoadMessages,
  onInspectMessage,
  onDeleteMessage,
}) {
  return (
    <div>
      {/* Metric Strip */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Total Inquiries</h3>
            <span className="stat-indicator-dot dot-total"></span>
          </div>
          <div className="stat-number">{String(msgCounts.all || messages.length).padStart(2, '0')}</div>
          <div className="stat-subtext">All Lifetime Inquiries</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Unread Messages</h3>
            <span className="stat-indicator-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }}></span>
          </div>
          <div className="stat-number" style={{ color: msgCounts.unread > 0 ? '#dc2626' : '#0f172a' }}>
            {String(msgCounts.unread).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Awaiting Response</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Replied Inquiries</h3>
            <span className="stat-indicator-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
          </div>
          <div className="stat-number" style={{ color: '#059669' }}>
            {String(msgCounts.replied).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Concierge Replies Logged</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Read / In Progress</h3>
            <span className="stat-indicator-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#64748b', display: 'inline-block' }}></span>
          </div>
          <div className="stat-number" style={{ color: '#475569' }}>
            {String(msgCounts.read).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Opened &amp; Reviewed</div>
        </div>
      </section>

      {/* Toolbar for Messages */}
      <section className="toolbar-card">
        <div className="filter-group">
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`res-filter-pill ${msgFilter === 'all' ? 'active' : ''}`}
              onClick={() => {
                setMsgFilter('all');
                onLoadMessages('all');
              }}
            >
              All Messages ({msgCounts.all})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${msgFilter === 'unread' ? 'active' : ''}`}
              style={msgFilter === 'unread' ? { background: '#f59e0b', borderColor: '#f59e0b', color: '#ffffff', fontWeight: 700 } : {}}
              onClick={() => {
                setMsgFilter('unread');
                onLoadMessages('unread');
              }}
            >
              Unread ({msgCounts.unread})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${msgFilter === 'read' ? 'active' : ''}`}
              onClick={() => {
                setMsgFilter('read');
                onLoadMessages('read');
              }}
            >
              Read ({msgCounts.read})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${msgFilter === 'replied' ? 'active' : ''}`}
              onClick={() => {
                setMsgFilter('replied');
                onLoadMessages('replied');
              }}
            >
              Replied ({msgCounts.replied})
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onLoadMessages(msgFilter, msgSearch);
            }}
            className="search-input-wrap"
            style={{ minWidth: '320px' }}
          >
            <span className="search-icon">
              <IconSearch size={15} />
            </span>
            <input
              type="text"
              placeholder="Search client name, email, phone, or message..."
              value={msgSearch}
              onChange={(e) => setMsgSearch(e.target.value)}
            />
          </form>
        </div>
      </section>

      {/* Inquiries Table */}
      <div className="fleet-table-container">
        {messagesLoading ? (
          <div className="loading-fleet-container">Loading concierge inquiries and client messages...</div>
        ) : messages.length === 0 ? (
          <div className="empty-fleet-container">
            <div className="empty-fleet-icon">
              <IconMail size={28} />
            </div>
            <h3>No Messages Found</h3>
            <p>
              When clients or visitors submit concierge inquiries via the public fleet showcase, they will appear here for
              review and direct email reply.
            </p>
          </div>
        ) : (
          <table className="fleet-table">
            <thead>
              <tr>
                <th>Client Info</th>
                <th>Subject &amp; Snippet</th>
                <th>Status Tag</th>
                <th>Date &amp; Time</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => {
                const isUnread = msg.status === 'unread';
                const isRead = msg.status === 'read';
                const isReplied = msg.status === 'replied';

                return (
                  <tr key={msg.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: '50%',
                            background: '#0f172a',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: '0.9rem',
                            flexShrink: 0,
                          }}
                        >
                          {(msg.name || 'C').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>
                              {msg.name || 'Anonymous Client'}
                            </span>
                            {msg.user_id ? (
                              <span className="member-tag-registered">Registered Member</span>
                            ) : (
                              <span className="member-tag-guest">Guest Visitor</span>
                            )}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
                            <a
                              href={`mailto:${msg.email}`}
                              style={{ color: 'inherit', textDecoration: 'none' }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              {msg.email}
                            </a>
                            {msg.phone && <span> • {msg.phone}</span>}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div style={{ maxWidth: '340px' }}>
                        <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.88rem', marginBottom: '3px' }}>
                          {msg.subject || 'Concierge Rental Inquiry'}
                        </div>
                        <div
                          style={{
                            fontSize: '0.78rem',
                            color: '#64748b',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {msg.message}
                        </div>
                      </div>
                    </td>

                    <td>
                      {isUnread && <span className="badge-msg-unread">Unread</span>}
                      {isRead && <span className="badge-msg-read">Read</span>}
                      {isReplied && <span className="badge-msg-replied">Replied</span>}
                    </td>

                    <td>
                      <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a' }}>
                        {new Date(msg.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                        {new Date(msg.created_at).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <button type="button" className="btn-action-inspect" onClick={() => onInspectMessage(msg)}>
                          Inspect &amp; Reply
                        </button>
                        <button
                          type="button"
                          className="action-btn action-delete"
                          title="Delete inquiry"
                          onClick={() => onDeleteMessage(msg)}
                        >
                          <IconTrash size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
