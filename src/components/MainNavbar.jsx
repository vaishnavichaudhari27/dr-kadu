import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { ALL_CLINIC_TREATMENTS, CLINIC_INFO } from '../data/clinicData';

const HEADER_NAV_ITEMS = [
  { label: 'Home', id: 'hero', hasHomeIcon: true },
  { label: 'About', id: 'about' },
  { label: 'Our Doctors', id: 'doctors' },
  { label: 'Treatments', id: 'treatments', hasDropdown: true },
  { label: 'Blog', id: 'blog' },
  { label: 'News', id: 'news' },
  { label: 'Events', id: 'events' },
  { label: 'Smile Gallery', id: 'gallery' },
  { label: 'Testimonials', id: 'testimonials' },
  { label: 'Contact Us', id: 'contact' },
];

export default function MainNavbar({
  activeTab,
  onSelectTab,
  onOpenTreatments,
  onBookAppointment,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleTabClick = (item) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    onSelectTab(item);
  };

  return (
    <nav className="main-navbar hero-nav-anim" aria-label="Primary Navigation">
      <div className="hero-shell navbar-inner">
        <a
          href="#hero"
          className="brand-lockup"
          onClick={(e) => {
            e.preventDefault();
            handleTabClick(HEADER_NAV_ITEMS[0]);
          }}
        >
          <img
            src={CLINIC_INFO.logo}
            alt="Dr. Kadu's Dental & Orthodontic Clinic Logo"
            className="brand-logo-img"
          />
          <span className="brand-text">
            <span className="brand-title">{CLINIC_INFO.shortNameLine1}</span>
            <span className="brand-subtitle">{CLINIC_INFO.shortNameLine2}</span>
          </span>
        </a>

        <span className="brand-nav-divider" aria-hidden="true" />

        <ul className="nav-links">
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            if (item.hasDropdown) {
              return (
                <li
                  key={item.id}
                  className="nav-item"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleTabClick(item)}
                    aria-expanded={dropdownOpen}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="treatments-dropdown"
                      >
                        {ALL_CLINIC_TREATMENTS.slice(0, 10).map((title) => (
                          <button
                            key={title}
                            type="button"
                            className="dropdown-item-btn"
                            onClick={() => {
                              setDropdownOpen(false);
                              onOpenTreatments();
                            }}
                          >
                            <span>{title}</span>
                          </button>
                        ))}
                        <button
                          type="button"
                          className="dropdown-item-btn dropdown-view-all"
                          onClick={() => {
                            setDropdownOpen(false);
                            onOpenTreatments();
                          }}
                        >
                          <span>View All 16 Treatments →</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={item.id} className="nav-item">
                <button
                  type="button"
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleTabClick(item)}
                >
                  {item.hasHomeIcon && <Home size={14} strokeWidth={2.3} />}
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn-nav-appointment"
            onClick={onBookAppointment}
          >
            <Calendar size={14} strokeWidth={2.3} />
            <span>Book Appointment</span>
            <ArrowRight size={14} strokeWidth={2.5} />
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="mobile-drawer"
          >
            <ul className="mobile-nav-list">
              {HEADER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`mobile-nav-link ${activeTab === item.id ? 'is-active' : ''}`}
                    onClick={() => handleTabClick(item)}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && <ChevronDown size={16} />}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="mobile-nav-link is-active"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookAppointment();
                  }}
                >
                  <span>Book Appointment</span>
                  <ArrowRight size={16} />
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
