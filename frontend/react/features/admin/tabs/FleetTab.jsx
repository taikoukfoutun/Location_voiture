import defaultCarBg from '../../../assets/luxury_coastal_car.jpg';
import { IconCar, IconEdit, IconLock, IconSearch, IconTrash } from '../../../components/common/Icons';

export default function FleetTab({
  cars,
  loading,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  onSearchSubmit,
  onOpenAdd,
  onOpenEdit,
  onRequestDelete,
}) {
  const totalCount = cars.length;
  const availableCount = cars.filter((c) => c.status === 'available').length;
  const rentedCount = cars.filter((c) => c.status === 'rented').length;
  const maintenanceCount = cars.filter((c) => c.status === 'maintenance').length;

  return (
    <div>
      {/* Fleet Metrics Strip */}
      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Total Fleet</h3>
            <span className="stat-indicator-dot dot-total"></span>
          </div>
          <div className="stat-number">{String(totalCount).padStart(2, '0')}</div>
          <div className="stat-subtext">Registered Vehicles</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Available</h3>
            <span className="stat-indicator-dot dot-available"></span>
          </div>
          <div className="stat-number">{String(availableCount).padStart(2, '0')}</div>
          <div className="stat-subtext">Immediate Dispatch</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>Chartered</h3>
            <span className="stat-indicator-dot dot-rented"></span>
          </div>
          <div className="stat-number">{String(rentedCount).padStart(2, '0')}</div>
          <div className="stat-subtext">Active Client Bookings</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <h3>In Service</h3>
            <span className="stat-indicator-dot dot-maintenance"></span>
          </div>
          <div className="stat-number">{String(maintenanceCount).padStart(2, '0')}</div>
          <div className="stat-subtext">Atelier / Inspection</div>
        </div>
      </section>

      {/* Toolbar & Filter Bar */}
      <section className="toolbar-card">
        <div className="filter-group">
          <form onSubmit={onSearchSubmit} className="search-input-wrap">
            <span className="search-icon">
              <IconSearch size={15} />
            </span>
            <input
              type="text"
              placeholder="Search marque, model, plate (e.g. Porsche 911, M4)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <select className="select-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="available">● Available</option>
            <option value="rented">● Chartered / Rented</option>
            <option value="maintenance">● In Service</option>
          </select>

          <select className="select-filter" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="">All Categories</option>
            <option value="Sports">Sports</option>
            <option value="Electric">Electric</option>
            <option value="Luxury Sedan">Luxury Sedan</option>
            <option value="SUV">SUV</option>
          </select>
        </div>

        <button type="button" className="add-car-btn" onClick={onOpenAdd}>
          <span>+ Add New Vehicle</span>
        </button>
      </section>

      {/* Big Vehicle Cards Showcase */}
      <div className="fleet-cards-grid">
        {loading ? (
          <div className="loading-fleet-container">Loading fleet telemetry and vehicles...</div>
        ) : cars.length === 0 ? (
          <div className="empty-fleet-container">
            <div className="empty-fleet-icon">
              <IconCar size={28} />
            </div>
            <h3>No Vehicles In Fleet</h3>
            <p>No vehicles match your active search or filters. Click &quot;+ Add New Vehicle&quot; to expand your fleet catalog.</p>
            <button type="button" className="add-car-btn" onClick={onOpenAdd} style={{ margin: '0 auto' }}>
              <span>+ Add First Vehicle</span>
            </button>
          </div>
        ) : (
          cars.map((car) => {
            const isRented = car.status === 'rented';
            const formattedRate = parseFloat(car.daily_rate || 0).toFixed(0);

            return (
              <div key={car.id} className="vehicle-big-card">
                <div className="card-top-meta">
                  <div className="card-meta-left">
                    <span className="plate-chip">{car.license_plate}</span>
                    <span className="year-chip">MY {car.year}</span>
                  </div>

                  <span className={`status-pill status-${car.status}`}>
                    <span className="status-dot"></span>
                    <span>{car.status === 'rented' ? 'Chartered' : car.status}</span>
                  </span>
                </div>

                <div className="card-hero-stage">
                  <img
                    src={car.image || defaultCarBg}
                    alt={`${car.brand} ${car.model}`}
                    className="card-hero-image"
                    onError={(e) => {
                      e.target.src = defaultCarBg;
                    }}
                  />
                  <div className="card-price-badge">
                    <span className="card-price-amount">${formattedRate}</span>
                    <span className="card-price-period">/ day</span>
                  </div>
                </div>

                <div className="card-body">
                  <div className="card-category-kicker">
                    {car.category} • {car.brand}
                  </div>

                  <h2 className="card-vehicle-title">
                    {car.brand} {car.model}
                  </h2>

                  <div className="spec-matrix-grid">
                    <div className="spec-cell">
                      <span className="spec-label">Output</span>
                      <span className="spec-value">{car.horsepower ? `${car.horsepower} HP` : '—'}</span>
                    </div>
                    <div className="spec-cell">
                      <span className="spec-label">Drive</span>
                      <span className="spec-value">{car.transmission || 'Auto'}</span>
                    </div>
                    <div className="spec-cell">
                      <span className="spec-label">Cockpit</span>
                      <span className="spec-value">{car.seating_capacity || 2} Seats</span>
                    </div>
                    <div className="spec-cell">
                      <span className="spec-label">Fuel</span>
                      <span className="spec-value">{car.fuel_type || 'Petrol'}</span>
                    </div>
                  </div>

                  <div className="telemetry-status-row">
                    <span className="telemetry-status-text">
                      <span>●</span>
                      <span>
                        {car.status === 'available' && (
                          <>
                            Status: <strong>Ready for Dispatch</strong>
                          </>
                        )}
                        {car.status === 'rented' && (
                          <>
                            Status: <strong>Active Client Charter</strong>
                          </>
                        )}
                        {car.status === 'maintenance' && (
                          <>
                            Status: <strong>In Atelier Inspection</strong>
                          </>
                        )}
                      </span>
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>
                      ID #{car.id}
                    </span>
                  </div>

                  <div className="card-actions-row">
                    <button type="button" className="action-edit-btn" onClick={() => onOpenEdit(car)}>
                      <IconEdit size={13} />
                      <span>Edit Specs</span>
                    </button>

                    <button
                      type="button"
                      className="action-delete-btn"
                      disabled={isRented}
                      title={isRented ? 'Cannot delete rented vehicle' : 'Remove vehicle from fleet'}
                      onClick={() => onRequestDelete(car)}
                    >
                      {isRented ? <IconLock size={13} /> : <IconTrash size={13} />}
                      <span>{isRented ? 'Locked' : 'Remove'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
