import { useState, useEffect, useMemo } from 'react';
import { getCars } from '../../api/carsApi';
import { getStoredUser } from '../../api/client';
import defaultCarBg from '../../assets/luxury_coastal_car.jpg';
import {
  IconArrowRight,
  IconFuel,
  IconGear,
  IconIdBadge,
  IconKey,
  IconLogo,
  IconPlate,
  IconSearch,
  IconShieldCheck,
  IconSliders,
} from '../../components/common/Icons';
import ContactSection from './ContactSection';
import ProfileSidebar from './ProfileSidebar';
import { AuthGateModal, VerificationGateModal } from './modals/AccessGateModals';
import CarDetailsModal from './modals/CarDetailsModal';
import BookingModal from './modals/BookingModal';
import '../../styles/showcase.css';

// Initial luxury fallback fleet so showroom displays immediately even if backend empty
const FALLBACK_FLEET = [
  {
    id: 101,
    brand: 'Mercedes-Benz',
    model: 'AMG GT 4-Door Coupe',
    year: 2024,
    category: 'Luxury',
    daily_rate: 195,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    seating_capacity: 4,
    horsepower: 435,
    license_plate: 'LUX-001',
    status: 'available',
    image: defaultCarBg,
  },
  {
    id: 102,
    brand: 'BMW',
    model: 'M4 Competition Coupe',
    year: 2024,
    category: 'Sports',
    daily_rate: 180,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    seating_capacity: 4,
    horsepower: 503,
    license_plate: 'M4-COMP',
    status: 'available',
    image: defaultCarBg,
  },
  {
    id: 103,
    brand: 'Porsche',
    model: 'Taycan 4S Cross Turismo',
    year: 2024,
    category: 'Luxury',
    daily_rate: 220,
    fuel_type: 'Electric',
    transmission: 'Automatic',
    seating_capacity: 5,
    horsepower: 530,
    license_plate: 'ELE-777',
    status: 'available',
    image: defaultCarBg,
  },
  {
    id: 104,
    brand: 'Range Rover',
    model: 'Sport Dynamic SE',
    year: 2023,
    category: 'SUV',
    daily_rate: 165,
    fuel_type: 'Hybrid',
    transmission: 'Automatic',
    seating_capacity: 5,
    horsepower: 395,
    license_plate: 'SUV-999',
    status: 'available',
    image: defaultCarBg,
  },
  {
    id: 105,
    brand: 'Audi',
    model: 'RS6 Avant Quattro',
    year: 2024,
    category: 'Sports',
    daily_rate: 210,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    seating_capacity: 5,
    horsepower: 591,
    license_plate: 'RS6-V8',
    status: 'rented',
    image: defaultCarBg,
  },
  {
    id: 106,
    brand: 'Tesla',
    model: 'Model S Plaid Tri-Motor',
    year: 2024,
    category: 'Sedan',
    daily_rate: 175,
    fuel_type: 'Electric',
    transmission: 'Automatic',
    seating_capacity: 5,
    horsepower: 1020,
    license_plate: 'TSL-1020',
    status: 'available',
    image: defaultCarBg,
  },
];

export default function FleetShowcase({
  user,
  onOpenLogin,
  onOpenRegister,
  onOpenUserPortal,
  onOpenAdminPortal,
  onLogout,
  intendedCar,
  onClearIntendedCar,
}) {
  const [fleet, setFleet] = useState([]);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTransmission, setSelectedTransmission] = useState('all');
  const [selectedFuel, setSelectedFuel] = useState('all');
  const [sortBy, setSortBy] = useState('recommended');

  // Modals & Sidebar
  const [selectedCarForSpecs, setSelectedCarForSpecs] = useState(null);
  const [authGateCar, setAuthGateCar] = useState(null);
  const [profileIncompleteCar, setProfileIncompleteCar] = useState(null);
  const [bookingCar, setBookingCar] = useState(intendedCar || null);
  const [profileSidebarOpen, setProfileSidebarOpen] = useState(false);

  // Fetch Fleet from Laravel Backend
  useEffect(() => {
    let isMounted = true;
    async function loadFleet() {
      try {
        const data = await getCars();
        if (isMounted) {
          setFleet(Array.isArray(data) && data.length > 0 ? data : FALLBACK_FLEET);
        }
      } catch (err) {
        console.warn('Backend fleet endpoint unavailable, using showcase fleet:', err);
        if (isMounted) {
          setFleet(FALLBACK_FLEET);
        }
      }
    }
    loadFleet();
    return () => {
      isMounted = false;
    };
  }, []);

  // When intendedCar arrives (e.g. after successful login), open booking modal automatically
  useEffect(() => {
    if (intendedCar && user) {
      setBookingCar(intendedCar);
    }
  }, [intendedCar, user]);

  // Filter & Sort Fleet
  const filteredFleet = useMemo(() => {
    return fleet
      .filter((car) => {
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchBrand = car.brand?.toLowerCase().includes(query);
          const matchModel = car.model?.toLowerCase().includes(query);
          const matchPlate = car.license_plate?.toLowerCase().includes(query);
          if (!matchBrand && !matchModel && !matchPlate) return false;
        }

        if (selectedCategory !== 'all' && car.category?.toLowerCase() !== selectedCategory.toLowerCase()) {
          return false;
        }
        if (selectedTransmission !== 'all' && car.transmission?.toLowerCase() !== selectedTransmission.toLowerCase()) {
          return false;
        }
        if (selectedFuel !== 'all' && car.fuel_type?.toLowerCase() !== selectedFuel.toLowerCase()) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return Number(a.daily_rate) - Number(b.daily_rate);
        if (sortBy === 'price-desc') return Number(b.daily_rate) - Number(a.daily_rate);
        if (sortBy === 'year-desc') return Number(b.year) - Number(a.year);
        if (a.status === 'available' && b.status !== 'available') return -1;
        if (b.status === 'available' && a.status !== 'available') return 1;
        return (Number(b.horsepower) || 0) - (Number(a.horsepower) || 0);
      });
  }, [fleet, searchQuery, selectedCategory, selectedTransmission, selectedFuel, sortBy]);

  const isProfileReady = (u) => {
    if (!u) return false;
    const hasAvatar = Boolean(u.avatar);
    const hasPhone = Boolean(u.phone && String(u.phone).trim().length > 5);
    const hasDoc = Boolean(u.license_uploaded || u.license_document);
    return hasAvatar && hasPhone && hasDoc;
  };

  const handleRentClick = (car) => {
    if (car.status !== 'available') return;

    const activeUser = user || getStoredUser();
    if (!activeUser) {
      setAuthGateCar(car);
      return;
    }
    if (!isProfileReady(activeUser)) {
      setProfileIncompleteCar(car);
      return;
    }
    setBookingCar(car);
  };

  const handleCloseBooking = () => {
    setBookingCar(null);
    if (onClearIntendedCar) onClearIntendedCar();
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const categories = ['all', 'Luxury', 'SUV', 'Sedan', 'Sports', 'City'];

  return (
    <>
      <div className="showcase-wrapper">
        {/* ================= TOP NAVBAR ================= */}
        <header className="public-navbar">
          <div className="nav-inner">
            <div className="brand-logo-area" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="brand-logo-icon">
                <IconLogo size={26} />
              </div>
              <div className="brand-titles">
                <span className="brand-name">
                  LOCATION <span className="brand-accent">VOITURES</span>
                </span>
                <span className="brand-tagline">Excellence Fleet</span>
              </div>
            </div>

            <nav className="nav-center-links">
              <button type="button" className="nav-link-btn active" onClick={() => scrollToSection('fleet-catalog')}>
                <span>Browse Fleet</span>
              </button>
              <button type="button" className="nav-link-btn" onClick={() => scrollToSection('how-it-works')}>
                <span>How It Works</span>
              </button>
              <button type="button" className="nav-link-btn" onClick={() => scrollToSection('agency-contact')}>
                <span>Contact &amp; Agency</span>
              </button>
            </nav>

            <div className="nav-actions">
              {user ? (
                <>
                  <button
                    type="button"
                    className="user-badge-pill user-badge-pill--clickable"
                    onClick={() => setProfileSidebarOpen(true)}
                    aria-label="Open profile panel"
                  >
                    <div className="user-avatar-mini">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name || 'Profile'} className="nav-avatar-img" />
                      ) : (
                        <span>{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
                      )}
                    </div>
                    <span className="user-name-mini">{user.name || 'Member'}</span>
                  </button>

                  {(user.role === 'admin' || user.role === 'gestionnaire') && (
                    <button type="button" className="btn-nav-portal" onClick={onOpenAdminPortal}>
                      <IconSliders size={15} />
                      <span>Admin Portal</span>
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button type="button" className="btn-ghost-signin" onClick={() => onOpenLogin()}>
                    Sign In
                  </button>
                  <button type="button" className="btn-primary-register" onClick={() => onOpenRegister()}>
                    <span>Create Account</span>
                    <IconArrowRight size={14} />
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        {/* ================= HERO SECTION (LIGHT LUXURY) ================= */}
        <section className="hero-section">
          <div className="hero-stage-banner">
            <div className="hero-stage-overlay" />
            <div className="hero-inner">
              <h1 className="hero-title">
                Drive the <span className="title-gradient">Extraordinary</span>.<br />
                Uncompromising Fleet Rental.
              </h1>
            </div>
          </div>

          <div className="search-filter-wrapper">
            <div className="search-filter-card">
              <div className="search-card-grid">
                <div className="filter-group">
                  <label className="filter-label">Search Marque or Model</label>
                  <div className="filter-input-wrap">
                    <span className="filter-input-icon">
                      <IconSearch size={16} />
                    </span>
                    <input
                      type="text"
                      className="filter-input"
                      placeholder="Search prestige marque or model (e.g. Porsche 911 GT3, Bentley, Ferrari)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Transmission</label>
                  <select
                    className="filter-select"
                    value={selectedTransmission}
                    onChange={(e) => setSelectedTransmission(e.target.value)}
                  >
                    <option value="all">All Transmissions</option>
                    <option value="Automatic">Automatic Transmission</option>
                    <option value="Manual">Manual Shift</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Motorization</label>
                  <select className="filter-select" value={selectedFuel} onChange={(e) => setSelectedFuel(e.target.value)}>
                    <option value="all">All Powertrains</option>
                    <option value="Petrol">Petrol High-Output</option>
                    <option value="Diesel">Diesel Touring</option>
                    <option value="Hybrid">Hybrid Performance</option>
                    <option value="Electric">Pure Electric EV</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Sort By</label>
                  <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="recommended">Curated Fleet First</option>
                    <option value="price-asc">Daily Rate: Low to High</option>
                    <option value="price-desc">Daily Rate: High to Low</option>
                    <option value="year-desc">Latest Model Year</option>
                  </select>
                </div>
              </div>

              <div className="category-pill-strip">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-pill ${selectedCategory.toLowerCase() === cat.toLowerCase() ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat === 'all' ? 'All Classes' : cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= FLEET CATALOG (LIGHT) ================= */}
        <section id="fleet-catalog" className="fleet-section">
          <div className="fleet-header">
            <div>
              <h2 className="fleet-heading-title">Curated Available Fleet</h2>
              <p className="fleet-heading-desc">
                Select any prestige model to inspect telemetry, powertrain specifications, and lock in your reservation.
              </p>
            </div>

            <div className="fleet-sorting-controls">
              <span className="fleet-count-pill">
                {filteredFleet.length} {filteredFleet.length === 1 ? 'vehicle' : 'vehicles'} available
              </span>
            </div>
          </div>

          {filteredFleet.length === 0 ? (
            <div className="empty-fleet-state">
              <div className="empty-icon-wrap">
                <IconSearch size={28} />
              </div>
              <h3 className="empty-title">No matching vehicles found</h3>
              <p className="empty-desc">
                Adjust your search marque, reset transmission preferences, or clear powertrain filters.
              </p>
              <button
                type="button"
                className="btn-reset-filters"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedTransmission('all');
                  setSelectedFuel('all');
                }}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="fleet-grid">
              {filteredFleet.map((car) => {
                const isAvail = car.status === 'available';
                return (
                  <article key={car.id} className="car-card">
                    <div className="car-image-stage">
                      <img
                        src={car.image || defaultCarBg}
                        alt={`${car.brand} ${car.model}`}
                        className="car-img"
                        onError={(e) => {
                          e.target.src = defaultCarBg;
                        }}
                      />

                      <span className={`car-status-pill ${car.status || 'available'}`}>
                        <span style={{ fontSize: '0.65rem' }}>●</span>
                        <span>{car.status === 'available' ? 'Available' : car.status || 'Reserved'}</span>
                      </span>

                      <span className="car-category-badge">{car.category || 'Luxury'}</span>

                      <div className="car-price-overlay">
                        <span className="car-price-value">${Number(car.daily_rate).toFixed(0)}</span>
                        <span className="car-price-unit">/ day</span>
                      </div>
                    </div>

                    <div className="car-content">
                      <div className="car-header-row">
                        <h3 className="car-brand-title">
                          {car.brand} {car.model}
                        </h3>
                        <div className="car-meta-subtitle">
                          <span>Year {car.year}</span>
                          <span className="meta-dot" />
                          <span>{car.seating_capacity || 5} Seats</span>
                          {car.horsepower ? (
                            <>
                              <span className="meta-dot" />
                              <span>{car.horsepower} HP</span>
                            </>
                          ) : null}
                        </div>
                      </div>

                      <div className="car-specs-grid">
                        <div className="spec-badge">
                          <span className="spec-icon-wrap">
                            <IconGear size={15} />
                          </span>
                          <span>{car.transmission || 'Automatic'}</span>
                        </div>
                        <div className="spec-badge">
                          <span className="spec-icon-wrap">
                            <IconFuel size={15} />
                          </span>
                          <span>{car.fuel_type || 'Petrol'}</span>
                        </div>
                        <div className="spec-badge">
                          <span className="spec-icon-wrap">
                            <IconPlate size={15} />
                          </span>
                          <span>{car.license_plate || 'VIP-PLATE'}</span>
                        </div>
                        <div className="spec-badge">
                          <span className="spec-icon-wrap">
                            <IconShieldCheck size={15} />
                          </span>
                          <span>Zero Excess</span>
                        </div>
                      </div>

                      <div className="card-actions-row">
                        <button type="button" className="btn-view-specs" onClick={() => setSelectedCarForSpecs(car)}>
                          View Specs
                        </button>

                        <button
                          type="button"
                          className="btn-rent-now"
                          disabled={!isAvail}
                          onClick={() => handleRentClick(car)}
                        >
                          <span>{isAvail ? 'Reserve Vehicle' : 'Currently Rented'}</span>
                          {isAvail && <IconArrowRight size={14} />}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* ================= HOW IT WORKS (LIGHT) ================= */}
        <section id="how-it-works" className="how-it-works-section">
          <div className="section-container">
            <div className="section-tag-center">
              <span className="section-pill">Effortless Concierge</span>
            </div>
            <h2 className="section-title-center">The Seamless Booking Experience</h2>
            <p className="section-desc-center">
              Experience the gold standard in prestige mobility through our streamlined 3-step digital journey.
            </p>

            <div className="steps-grid">
              <div className="step-box">
                <span className="step-number">01</span>
                <img
                  className="step-photo"
                  src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=85&auto=format&fit=crop"
                  alt="Luxury supercar cockpit"
                  loading="lazy"
                />
                <div className="step-icon-wrap">
                  <IconSearch size={22} />
                </div>
                <h3 className="step-title">1. Curate Your Supercar</h3>
                <p className="step-text">
                  Browse our open luxury catalog. Review real-time horsepower, transmission dynamics, and all-inclusive
                  daily pricing without preliminary sign-up.
                </p>
              </div>

              <div className="step-box">
                <span className="step-number">02</span>
                <img
                  className="step-photo"
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=85&auto=format&fit=crop"
                  alt="Digital identity verification on mobile"
                  loading="lazy"
                />
                <div className="step-icon-wrap">
                  <IconIdBadge size={22} />
                </div>
                <h3 className="step-title">2. Frictionless ID Verification</h3>
                <p className="step-text">
                  Verify your profile in minutes. Upload your driver&apos;s license in PDF or high-resolution photo format
                  for encrypted, rapid concierge approval.
                </p>
              </div>

              <div className="step-box">
                <span className="step-number">03</span>
                <div className="step-icon-wrap">
                  <IconKey size={22} />
                </div>
                <img
                  className="step-photo"
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=85&auto=format&fit=crop"
                  alt="Luxury vehicle at private handover"
                  loading="lazy"
                />
                <h3 className="step-title">3. Delivery &amp; Driving</h3>
                <p className="step-text">
                  Receive your vehicle at our private showroom, private aviation terminal, or luxury hotel doorstep
                  with 24/7 dedicated assistance.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ContactSection user={user} />

        {/* ================= FOOTER (LIGHT) ================= */}
        <footer className="public-footer">
          <div className="footer-inner">
            <div>
              <div className="brand-logo-area">
                <div className="brand-logo-icon">
                  <IconLogo size={24} />
                </div>
                <div className="brand-titles">
                  <span className="brand-name">
                    LOCATION <span className="brand-accent">VOITURES</span>
                  </span>
                  <span className="brand-tagline">Excellence Fleet</span>
                </div>
              </div>
              <p className="footer-brand-p">
                Premier luxury automobile rental and concierge services. Curated supercars, encrypted digital key
                delivery, and 24/7 dedicated client care.
              </p>
            </div>

            <div>
              <h4 className="footer-col-title">Fleet Portfolios</h4>
              <ul className="footer-links-list">
                <li
                  className="footer-link-item"
                  onClick={() => {
                    setSelectedCategory('Luxury');
                    scrollToSection('fleet-catalog');
                  }}
                >
                  Bespoke Sedans
                </li>
                <li
                  className="footer-link-item"
                  onClick={() => {
                    setSelectedCategory('SUV');
                    scrollToSection('fleet-catalog');
                  }}
                >
                  Prestige SUVs
                </li>
                <li
                  className="footer-link-item"
                  onClick={() => {
                    setSelectedCategory('Sports');
                    scrollToSection('fleet-catalog');
                  }}
                >
                  High-Performance Coupes
                </li>
                <li
                  className="footer-link-item"
                  onClick={() => {
                    setSelectedCategory('Electric');
                    scrollToSection('fleet-catalog');
                  }}
                >
                  Electric Performance
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Services &amp; Terms</h4>
              <ul className="footer-links-list">
                <li className="footer-link-item">Rental Conditions &amp; Insurance</li>
                <li className="footer-link-item">VIP Handover &amp; Airport Escort</li>
                <li className="footer-link-item">Driver License Requirements</li>
                <li className="footer-link-item">Security Deposit Protocol</li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Client Access</h4>
              <ul className="footer-links-list">
                {user ? (
                  <>
                    <li className="footer-link-item" onClick={onOpenUserPortal}>
                      Customer Portal
                    </li>
                    <li className="footer-link-item" onClick={onLogout}>
                      Sign Out
                    </li>
                  </>
                ) : (
                  <>
                    <li className="footer-link-item" onClick={() => onOpenLogin()}>
                      Driver Sign In
                    </li>
                    <li className="footer-link-item" onClick={() => onOpenRegister()}>
                      Register Driver Account
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>

          <div className="footer-bottom-row">
            <span>© {new Date().getFullYear()} Location Voitures Prestige. All rights reserved.</span>
            <span>Telematics Encrypted • Zero Excess VIP Protection • ISO-27001 Certified</span>
          </div>
        </footer>

        <AuthGateModal
          car={authGateCar}
          onClose={() => setAuthGateCar(null)}
          onOpenLogin={onOpenLogin}
          onOpenRegister={onOpenRegister}
        />

        <VerificationGateModal
          car={profileIncompleteCar}
          user={user}
          onClose={() => setProfileIncompleteCar(null)}
          onOpenUserPortal={onOpenUserPortal}
        />

        <CarDetailsModal
          car={selectedCarForSpecs}
          onClose={() => setSelectedCarForSpecs(null)}
          onRent={handleRentClick}
        />

        <BookingModal
          car={bookingCar}
          user={user}
          onClose={handleCloseBooking}
          onOpenUserPortal={onOpenUserPortal}
        />
      </div>

      <ProfileSidebar
        user={user}
        isOpen={profileSidebarOpen}
        onClose={() => setProfileSidebarOpen(false)}
        onOpenUserPortal={onOpenUserPortal}
        onLogout={onLogout}
      />
    </>
  );
}
