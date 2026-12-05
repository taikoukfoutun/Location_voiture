import { useState, useEffect } from 'react';
import { submitContactMessage } from '../../api/contactApi';
import {
  IconAlert,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
} from '../../components/common/Icons';

export default function ContactSection({ user }) {
  const [contactData, setContactData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    subject: 'General Inquiry',
    message: '',
  });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [submittingContact, setSubmittingContact] = useState(false);
  const [contactError, setContactError] = useState('');

  useEffect(() => {
    if (user) {
      setContactData((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmittingContact(true);
    setContactError('');
    try {
      await submitContactMessage({
        user_id: user?.id || null,
        name: contactData.name,
        email: contactData.email,
        phone: contactData.phone,
        subject: contactData.subject || 'General Inquiry',
        message: contactData.message,
      });
      setContactSuccess(true);
      setTimeout(() => {
        setContactSuccess(false);
        setContactData({
          name: user?.name || '',
          email: user?.email || '',
          phone: user?.phone || '',
          subject: 'General Inquiry',
          message: '',
        });
      }, 5000);
    } catch (err) {
      setContactError(err.message || 'Failed to submit concierge request. Please try again.');
    } finally {
      setSubmittingContact(false);
    }
  };

  return (
    <section id="agency-contact" className="contact-section">
      <div className="contact-grid">
        <div className="contact-info-col">
          <div>
            <span className="contact-badge">Direct Agency Concierge</span>
            <h2 className="contact-col-title">Connect with Our Private Desk</h2>
            <p className="contact-col-desc">
              Require bespoke handover at an airport tarmac, multi-week executive hire, or corporate fleet logistics?
              Our concierge team is at your immediate service.
            </p>

            <div className="contact-detail-list">
              <div className="contact-detail-row">
                <div className="detail-icon-circle">
                  <IconPin size={18} />
                </div>
                <div>
                  <div className="detail-label">Agency Headquarters</div>
                  <div className="detail-value">Boulevard de la Corniche, Marina Bay, Agency Hub</div>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="detail-icon-circle">
                  <IconPhone size={18} />
                </div>
                <div>
                  <div className="detail-label">Direct Concierge Line</div>
                  <div className="detail-value">+33 (0) 1 42 68 55 00 / +212 522 99 88 77</div>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="detail-icon-circle">
                  <IconMail size={18} />
                </div>
                <div>
                  <div className="detail-label">Email Concierge</div>
                  <div className="detail-value">concierge@prestige-motors.com</div>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="detail-icon-circle">
                  <IconClock size={18} />
                </div>
                <div>
                  <div className="detail-label">Operating Schedule</div>
                  <div className="detail-value">Monday – Saturday: 08:00 – 21:00 | Sunday: 09:00 – 19:00</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="contact-form-col">
          <h3 className="form-title-h3">Submit Private Inquiry</h3>
          <p className="form-desc-p">Our concierge team reviews and answers within 15 minutes.</p>

          {contactSuccess ? (
            <div
              style={{
                padding: '30px',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '14px',
                textAlign: 'center',
                color: '#166534',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: '#dcfce7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <IconCheck size={24} color="#16a34a" />
                </div>
              </div>
              <h4 style={{ fontWeight: 800, marginBottom: '6px', color: '#166534', fontSize: '1.1rem' }}>
                Inquiry Transmitted Successfully
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#15803d' }}>
                Your concierge inquiry has been received. Our team will contact you shortly via email.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit}>
              <div className="contact-input-grid">
                <div>
                  <label className="contact-label">Full Name</label>
                  <input
                    type="text"
                    required
                    className="contact-field"
                    placeholder="Full legal name as on passport / ID"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="contact-label">Email Address</label>
                  <input
                    type="email"
                    required
                    className="contact-field"
                    placeholder="client@private-office.com"
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="contact-input-grid">
                <div>
                  <label className="contact-label">Telephone / WhatsApp</label>
                  <input
                    type="tel"
                    className="contact-field"
                    placeholder="+33 6 00 00 00 00"
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="contact-label">Inquiry Subject</label>
                  <select
                    className="contact-field"
                    value={contactData.subject}
                    onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                    style={{ background: '#ffffff', cursor: 'pointer' }}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Vehicle Availability & Rates">Vehicle Availability &amp; Rates</option>
                    <option value="VIP Chauffeur Service">VIP Chauffeur Service</option>
                    <option value="Corporate Booking">Corporate Booking</option>
                    <option value="Reservation Modification">Reservation Modification</option>
                  </select>
                </div>
              </div>

              <div className="contact-input-full">
                <label className="contact-label">Concierge Requirements</label>
                <textarea
                  rows="4"
                  required
                  className="contact-field"
                  placeholder="Specify bespoke concierge requests (airport tarmac handover, private chauffeur, child seat, specific vehicle model)..."
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                />
              </div>

              {contactError && (
                <div
                  style={{
                    padding: '10px 16px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    borderRadius: '8px',
                    color: '#dc2626',
                    fontSize: '0.85rem',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <IconAlert size={16} color="#dc2626" />
                  <span>{contactError}</span>
                </div>
              )}

              <button type="submit" className="btn-submit-contact" disabled={submittingContact}>
                {submittingContact ? (
                  <>
                    <span
                      style={{
                        display: 'inline-block',
                        width: 16,
                        height: 16,
                        border: '2px solid rgba(255, 255, 255, 0.3)',
                        borderTopColor: '#ffffff',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite',
                      }}
                    />
                    <span>Transmitting Request...</span>
                  </>
                ) : (
                  <>
                    <span>Transmit Concierge Request</span>
                    <IconArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
