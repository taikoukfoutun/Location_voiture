import { useState } from 'react';
import { IconPrinter } from '../../components/common/Icons';

export default function ReceiptModal({ reservation, user, onClose }) {
  const [fallbackTimestamp] = useState(() => new Date().toLocaleString());

  if (!reservation) return null;

  return (
    <div className="vault-modal-backdrop" onClick={onClose}>
      <div className="vault-modal-card receipt-container" onClick={(e) => e.stopPropagation()}>
        <div className="receipt-sheet">
          <div className="receipt-stamp">PAID IN FULL</div>

          <div className="receipt-header-brand">LOCATION VOITURES</div>
          <div className="receipt-sub">PREMIUM AUTOMOTIVE CONCIERGE &amp; RENTAL SERVICES</div>

          <div style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: '16px' }}>
            <strong>Transaction Ref:</strong> {reservation.transaction_id || 'LV-TXN-COMPLETED'}
            <br />
            <strong>Date &amp; Time:</strong>{' '}
            {reservation.paid_at ? new Date(reservation.paid_at).toLocaleString() : fallbackTimestamp}
          </div>

          <div className="receipt-grid">
            <div>
              <div className="receipt-cell-label">Client Name</div>
              <div className="receipt-cell-val">{reservation.driver_name || user?.name}</div>
            </div>
            <div>
              <div className="receipt-cell-label">Client Email</div>
              <div className="receipt-cell-val">{reservation.driver_email || user?.email}</div>
            </div>
            <div>
              <div className="receipt-cell-label">Vehicle Reserved</div>
              <div className="receipt-cell-val">
                {reservation.car?.brand} {reservation.car?.model}
              </div>
            </div>
            <div>
              <div className="receipt-cell-label">Registration / Plate</div>
              <div className="receipt-cell-val">{reservation.car?.license_plate || 'VIP-FLEET'}</div>
            </div>
            <div>
              <div className="receipt-cell-label">Rental Duration</div>
              <div className="receipt-cell-val">
                {String(reservation.start_date).split('T')[0]} &nbsp;→&nbsp;{' '}
                {String(reservation.end_date).split('T')[0]}
              </div>
            </div>
            <div>
              <div className="receipt-cell-label">Handover Point</div>
              <div className="receipt-cell-val">{reservation.pickup_location || 'Main Showroom'}</div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: '#090a0f',
              color: '#ffffff',
              padding: '16px 20px',
              borderRadius: '12px',
            }}
          >
            <div>
              <div style={{ fontSize: '0.74rem', textTransform: 'uppercase', color: '#94a3b8' }}>
                Payment Method
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '2px' }}>
                Showroom Counter Settlement
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.74rem', textTransform: 'uppercase', color: '#94a3b8' }}>
                Total Amount Paid
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#10b981' }}>
                ${Number(reservation.total_price).toFixed(2)}
              </div>
            </div>
          </div>

          <div className="receipt-actions">
            <button type="button" className="btn-receipt-close" onClick={onClose}>
              Close
            </button>
            <button type="button" className="btn-receipt-print" onClick={() => window.print()}>
              <IconPrinter size={16} />
              <span>Print Official Receipt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
