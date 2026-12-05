import defaultCarBg from '../../../assets/luxury_coastal_car.jpg';
import { IconArrowRight, IconCheck, IconClose } from '../../../components/common/Icons';

export default function CarDetailsModal({ car, onClose, onRent }) {
  if (!car) return null;

  return (
    <div className="modal-backdrop-blur" onClick={onClose}>
      <div className="modal-window modal-window-lg" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-x" onClick={onClose}>
          <IconClose size={16} />
        </button>

        <div style={{ height: '320px', width: '100%', position: 'relative', background: '#090b10' }}>
          <img
            src={car.image || defaultCarBg}
            alt={`${car.brand} ${car.model}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = defaultCarBg;
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '28px 32px',
              background: 'linear-gradient(180deg, transparent 0%, rgba(9, 10, 15, 0.92) 100%)',
              color: '#ffffff',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    background: 'rgba(255,255,255,0.2)',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    letterSpacing: '0.8px',
                    border: '1px solid rgba(255,255,255,0.3)',
                  }}
                >
                  {car.category || 'Luxury'}
                </span>
                <h2 style={{ fontSize: '1.9rem', fontWeight: 800, marginTop: '8px', letterSpacing: '-0.5px' }}>
                  {car.brand} {car.model}
                </h2>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', fontFamily: 'Space Grotesk, sans-serif' }}>
                  ${Number(car.daily_rate).toFixed(0)}
                </span>
                <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}> / day</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '32px' }}>
          <h4
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: 'var(--text-muted)',
              marginBottom: '14px',
            }}
          >
            Technical Specifications
          </h4>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              marginBottom: '26px',
            }}
          >
            <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.6px' }}>TRANSMISSION</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#090a0f', marginTop: '3px' }}>
                {car.transmission || 'Automatic'}
              </div>
            </div>
            <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.6px' }}>MOTORIZATION</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#090a0f', marginTop: '3px' }}>
                {car.fuel_type || 'Petrol'}
              </div>
            </div>
            <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.6px' }}>HORSEPOWER</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#090a0f', marginTop: '3px' }}>
                {car.horsepower || '450+'} HP
              </div>
            </div>
            <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.6px' }}>SEATING CAPACITY</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#090a0f', marginTop: '3px' }}>
                {car.seating_capacity || 5} Passengers
              </div>
            </div>
            <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.6px' }}>MODEL YEAR</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#090a0f', marginTop: '3px' }}>{car.year}</div>
            </div>
            <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.6px' }}>AVAILABILITY</div>
              <div
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: car.status === 'available' ? '#16a34a' : '#d97706',
                  marginTop: '3px',
                  textTransform: 'capitalize',
                }}
              >
                {car.status === 'available' ? 'Available Now' : car.status || 'Reserved'}
              </div>
            </div>
          </div>

          <h4
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: 'var(--text-muted)',
              marginBottom: '14px',
            }}
          >
            White-Glove Inclusions
          </h4>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginBottom: '32px',
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconCheck size={16} color="#090a0f" />
              <span>Comprehensive Collision &amp; Theft Insurance</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconCheck size={16} color="#090a0f" />
              <span>250 km / day allowance included</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconCheck size={16} color="#090a0f" />
              <span>24/7 VIP Roadside Assistance &amp; Recovery</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconCheck size={16} color="#090a0f" />
              <span>Showroom detail &amp; bespoke preparation</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px' }}>
            <button
              type="button"
              style={{
                flex: 1,
                background: '#f1f5f9',
                border: '1px solid var(--border-medium)',
                color: '#090a0f',
                padding: '13px',
                borderRadius: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              onClick={onClose}
            >
              Close Specs
            </button>
            <button
              type="button"
              style={{
                flex: 1.5,
                background: car.status === 'available' ? '#090a0f' : '#e2e8f0',
                color: car.status === 'available' ? '#ffffff' : 'var(--text-dim)',
                border: 'none',
                padding: '13px',
                borderRadius: '12px',
                fontWeight: 700,
                cursor: car.status === 'available' ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
              disabled={car.status !== 'available'}
              onClick={() => {
                onClose();
                onRent(car);
              }}
            >
              <span>{car.status === 'available' ? 'Reserve This Vehicle' : 'Currently Rented'}</span>
              {car.status === 'available' && <IconArrowRight size={15} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
