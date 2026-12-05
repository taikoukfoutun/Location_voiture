import { IconSearch, IconUser } from '../../../components/common/Icons';

export default function UsersTab({
  usersList,
  usersLoading,
  userSearch,
  setUserSearch,
  userStatusFilter,
  setUserStatusFilter,
  userCounts,
  userActionLoadingId,
  onReloadUsers,
  onActivateUser,
  onRequestDeactivateUser,
}) {
  return (
    <div>
      {/* Users Metrics Strip */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Total Clients</h3>
            <span className="stat-indicator-dot dot-total"></span>
          </div>
          <div className="stat-number">{String(userCounts.total).padStart(2, '0')}</div>
          <div className="stat-subtext">All Registered Member Accounts</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Active Accounts</h3>
            <span className="stat-indicator-dot dot-available"></span>
          </div>
          <div className="stat-number" style={{ color: '#0f172a' }}>
            {String(userCounts.active).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Authorized For Vehicle Booking</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Deactivated</h3>
            <span className="stat-indicator-dot dot-maintenance"></span>
          </div>
          <div className="stat-number" style={{ color: userCounts.deactivated > 0 ? '#0f172a' : '#64748b' }}>
            {String(userCounts.deactivated).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Suspended Or Locked Accounts</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Verified Drivers</h3>
            <span className="stat-indicator-dot" style={{ background: '#0f172a' }}></span>
          </div>
          <div className="stat-number">{String(usersList.filter((u) => u.license_uploaded).length).padStart(2, '0')}</div>
          <div className="stat-subtext">Uploaded Driver Credentials</div>
        </div>
      </section>

      {/* Users Filter & Search Toolbar */}
      <section className="toolbar-card">
        <div className="res-filter-strip" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`res-filter-pill ${userStatusFilter === 'all' ? 'active' : ''}`}
            onClick={() => setUserStatusFilter('all')}
          >
            All Accounts ({userCounts.total})
          </button>
          <button
            type="button"
            className={`res-filter-pill ${userStatusFilter === 'active' ? 'active' : ''}`}
            onClick={() => setUserStatusFilter('active')}
          >
            Active ({userCounts.active})
          </button>
          <button
            type="button"
            className={`res-filter-pill ${userStatusFilter === 'deactivated' ? 'active' : ''}`}
            onClick={() => setUserStatusFilter('deactivated')}
          >
            Deactivated ({userCounts.deactivated})
          </button>
        </div>

        <div className="filter-group" style={{ justifyContent: 'flex-end' }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onReloadUsers();
            }}
            className="search-input-wrap"
          >
            <span className="search-icon">
              <IconSearch size={15} />
            </span>
            <input
              type="text"
              placeholder="Search user by name, email, phone, license..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
            />
          </form>
        </div>
      </section>

      {/* Users Table */}
      <div className="fleet-table-container">
        {usersLoading ? (
          <div className="loading-fleet-container">Loading registered user accounts...</div>
        ) : usersList.length === 0 ? (
          <div className="empty-fleet-container">
            <div className="empty-fleet-icon">
              <IconUser size={28} />
            </div>
            <h3>No Users Found</h3>
            <p>No registered accounts match the selected filters or search parameters.</p>
          </div>
        ) : (
          <table className="fleet-table">
            <thead>
              <tr>
                <th>Client / User</th>
                <th>Contact Details</th>
                <th>Driver License</th>
                <th>Registered On</th>
                <th>Account Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map((clientUser) => {
                const isActive = Boolean(clientUser.is_active);
                const isActionBusy = userActionLoadingId === clientUser.id;

                return (
                  <tr key={clientUser.id}>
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
                            overflow: 'hidden',
                          }}
                        >
                          {clientUser.avatar ? (
                            <img
                              src={clientUser.avatar}
                              alt={clientUser.name}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          ) : (
                            (clientUser.name || 'U').charAt(0).toUpperCase()
                          )}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>
                              {clientUser.name || 'Unnamed Client'}
                            </span>
                            <span
                              style={{
                                fontSize: '0.7rem',
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: '4px',
                                background: '#f1f5f9',
                                color: '#475569',
                                border: '1px solid #e2e8f0',
                              }}
                            >
                              ID #{clientUser.id}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '2px' }}>
                            {clientUser.rentals_count || 0} booking{clientUser.rentals_count === 1 ? '' : 's'} placed
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#0f172a' }}>
                        <a
                          href={`mailto:${clientUser.email}`}
                          style={{ color: 'inherit', textDecoration: 'none' }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {clientUser.email}
                        </a>
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#64748b', marginTop: '2px' }}>
                        {clientUser.phone || 'No phone recorded'}
                      </div>
                      {clientUser.address && (
                        <div
                          style={{
                            fontSize: '0.72rem',
                            color: '#94a3b8',
                            marginTop: '2px',
                            maxWidth: '240px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {clientUser.address}
                        </div>
                      )}
                    </td>

                    <td>
                      {clientUser.license_number ? (
                        <div>
                          <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.84rem', color: '#0f172a' }}>
                            {clientUser.license_number}
                          </span>
                          {clientUser.license_expiry && (
                            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                              Exp: {String(clientUser.license_expiry).split('T')[0]}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>License Not Uploaded</span>
                      )}
                    </td>

                    <td>
                      <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a' }}>
                        {new Date(clientUser.created_at).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                        {new Date(clientUser.created_at).toLocaleTimeString(undefined, {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </td>

                    <td>
                      {isActive ? (
                        <span className="badge-user-active">Active</span>
                      ) : (
                        <span className="badge-user-deactivated">Deactivated</span>
                      )}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        {isActive ? (
                          <button
                            type="button"
                            className="btn-user-deactivate"
                            disabled={isActionBusy}
                            onClick={() => onRequestDeactivateUser(clientUser)}
                            title="Deactivate account to prevent login and bookings"
                          >
                            {isActionBusy ? 'Updating...' : 'Deactivate'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn-user-activate"
                            disabled={isActionBusy}
                            onClick={() => onActivateUser(clientUser)}
                            title="Reactivate client account"
                          >
                            {isActionBusy ? 'Updating...' : 'Activate'}
                          </button>
                        )}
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
