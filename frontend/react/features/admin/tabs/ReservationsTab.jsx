import { IconCalendar, IconSearch } from '../../../components/common/Icons';

export default function ReservationsTab({
  reservations,
  resLoading,
  resFilter,
  setResFilter,
  resSearch,
  setResSearch,
  resCounts,
  statusActionLoading,
  onSearchSubmit,
  onInspect,
  onAccept,
  onReportIssue,
  onComplete,
}) {
  const settledRevenue =
    resCounts.total_revenue !== undefined
      ? resCounts.total_revenue
      : reservations
          .filter((r) => r.payment_status === 'paid')
          .reduce((s, r) => s + Number(r.total_price || 0), 0);

  return (
    <div>
      {/* Metric Strip */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Total Bookings</h3>
            <span className="stat-indicator-dot dot-total"></span>
          </div>
          <div className="stat-number">{String(reservations.length).padStart(2, '0')}</div>
          <div className="stat-subtext">All Lifetime Records</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Pending Review</h3>
            <span className="stat-indicator-dot" style={{ background: '#f59e0b' }}></span>
          </div>
          <div className="stat-number" style={{ color: resCounts.pending > 0 ? '#b45309' : '#0f172a' }}>
            {String(resCounts.pending).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Awaiting Document Check</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Active Chartered</h3>
            <span className="stat-indicator-dot dot-available"></span>
          </div>
          <div className="stat-number" style={{ color: '#059669' }}>
            {String(resCounts.confirmed).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Vehicles Out on Rental</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Action Required</h3>
            <span className="stat-indicator-dot dot-maintenance"></span>
          </div>
          <div className="stat-number" style={{ color: resCounts.rejected > 0 ? '#dc2626' : '#0f172a' }}>
            {String(resCounts.rejected).padStart(2, '0')}
          </div>
          <div className="stat-subtext">Flagged / Issue Reported</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Settled Revenue</h3>
            <span className="stat-indicator-dot dot-available"></span>
          </div>
          <div
            className="stat-number"
            style={{ color: '#059669', fontSize: '1.45rem', fontFamily: 'Space Grotesk, sans-serif' }}
          >
            ${settledRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="stat-subtext">Total Paid Bookings</div>
        </div>
      </section>

      {/* Filter Pills & Search Strip */}
      <section className="toolbar-card" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <div className="res-filter-strip" style={{ marginBottom: 0 }}>
            <button
              type="button"
              className={`res-filter-pill ${resFilter === 'all' ? 'active' : ''}`}
              onClick={() => setResFilter('all')}
            >
              All Bookings ({reservations.length})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${resFilter === 'pending' ? 'active' : ''}`}
              onClick={() => setResFilter('pending')}
            >
              Pending Review ({resCounts.pending})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${resFilter === 'confirmed' ? 'active' : ''}`}
              onClick={() => setResFilter('confirmed')}
            >
              Confirmed &amp; Active ({resCounts.confirmed})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${resFilter === 'paid' ? 'active' : ''}`}
              onClick={() => setResFilter('paid')}
            >
              Paid ({reservations.filter((r) => r.payment_status === 'paid').length})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${resFilter === 'unpaid' ? 'active' : ''}`}
              onClick={() => setResFilter('unpaid')}
            >
              Unpaid ({reservations.filter((r) => r.payment_status !== 'paid').length})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${resFilter === 'rejected' ? 'active' : ''}`}
              onClick={() => setResFilter('rejected')}
            >
              Issues Flagged ({resCounts.rejected})
            </button>
            <button
              type="button"
              className={`res-filter-pill ${resFilter === 'completed' ? 'active' : ''}`}
              onClick={() => setResFilter('completed')}
            >
              Completed ({resCounts.completed})
            </button>
          </div>

          <form onSubmit={onSearchSubmit} className="search-input-wrap" style={{ minWidth: '300px' }}>
            <span className="search-icon">
              <IconSearch size={15} />
            </span>
            <input
              type="text"
              placeholder="Search client, plate, or vehicle..."
              value={resSearch}
              onChange={(e) => setResSearch(e.target.value)}
            />
          </form>
        </div>
      </section>

      {/* Reservations Table */}
      <div className="fleet-table-container">
        {resLoading ? (
          <div className="loading-fleet-container">Loading reservations and telemetry records...</div>
        ) : reservations.length === 0 ? (
          <div className="empty-fleet-container">
            <div className="empty-fleet-icon">
              <IconCalendar size={28} />
            </div>
            <h3>No Reservations Found</h3>
            <p>
              When clients reserve vehicles on the public fleet storefront, their bookings and driver license credentials
              appear here for verification.
            </p>
          </div>
        ) : (
          <table className="fleet-table">
            <thead>
              <tr>
                <th>Client / Driver</th>
                <th>Reserved Vehicle</th>
                <th>Rental Dates</th>
                <th>Total Amount</th>
                <th>Payment</th>
                <th>Review Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((res) => {
                const car = res.car || {};
                const isPending = res.status === 'pending';
                const isConfirmed = res.status === 'confirmed';
                const isRejected = res.status === 'rejected';
                const isCompleted = res.status === 'completed';
                const isPaid = res.payment_status === 'paid';

                return (
                  <tr key={res.id}>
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
                            overflow: 'hidden',
                          }}
                        >
                          {res.driver_avatar ? (
                            <img src={res.driver_avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          ) : (
                            (res.driver_name || 'U').charAt(0).toUpperCase()
                          )}
                        </div>
                        <div>
                          <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>
                            {res.driver_name || 'Customer'}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                            {res.driver_email || 'No email'} • {res.driver_phone || 'No phone'}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {car.image && (
                          <img
                            src={car.image}
                            alt=""
                            style={{ width: 44, height: 30, objectFit: 'cover', borderRadius: 6, border: '1px solid #e2e8f0' }}
                          />
                        )}
                        <div>
                          <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.88rem' }}>
                            {car.brand || 'Vehicle'} {car.model || ''}
                          </div>
                          <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                            Plate: <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{car.license_plate || 'VIP-FLEET'}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                        {String(res.start_date).split('T')[0]} → {String(res.end_date).split('T')[0]}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                        {res.pickup_location || 'Showroom Agency'}
                      </div>
                    </td>

                    <td>
                      <div style={{ fontWeight: 800, color: '#0f172a', fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.95rem' }}>
                        ${Number(res.total_price).toFixed(2)}
                      </div>
                    </td>

                    <td>
                      {isPaid ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            background: '#ecfdf5',
                            color: '#059669',
                            border: '1px solid #a7f3d0',
                            padding: '3px 8px',
                            borderRadius: '6px',
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            textTransform: 'uppercase',
                          }}
                        >
                          ✓ Paid
                        </span>
                      ) : (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            background: '#fffbeb',
                            color: '#d97706',
                            border: '1px solid #fde68a',
                            padding: '3px 8px',
                            borderRadius: '6px',
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            textTransform: 'uppercase',
                          }}
                        >
                          Unpaid
                        </span>
                      )}
                    </td>

                    <td>
                      {isPending && <span className="badge-res-pending">Pending Review</span>}
                      {isConfirmed && <span className="badge-res-confirmed">Confirmed</span>}
                      {isRejected && <span className="badge-res-rejected">Action Required</span>}
                      {isCompleted && <span className="badge-res-completed">Completed</span>}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                        <button type="button" className="btn-action-inspect" onClick={() => onInspect(res)}>
                          Inspect
                        </button>

                        {isPending && (
                          <>
                            <button
                              type="button"
                              className="btn-action-accept"
                              title="Accept & Confirm (Automatically switches car to Rented)"
                              disabled={statusActionLoading}
                              onClick={() => onAccept(res)}
                            >
                              Accept
                            </button>
                            <button
                              type="button"
                              className="btn-action-reject"
                              title="Report documentation issue or reject"
                              disabled={statusActionLoading}
                              onClick={() => onReportIssue(res)}
                            >
                              Report Issue
                            </button>
                          </>
                        )}

                        {isConfirmed && (
                          <button
                            type="button"
                            style={{
                              background: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              color: '#0f172a',
                              padding: '6px 12px',
                              borderRadius: '8px',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                            disabled={statusActionLoading}
                            onClick={() => onComplete(res)}
                            title="Check-in vehicle and return to available"
                          >
                            Return Car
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
