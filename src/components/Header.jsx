import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Clock,
  Home,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  ALL_CLINIC_TREATMENTS,
  CLINIC_INFO,
  NAV_ITEMS,
} from '../data/clinicData';

/**
 * Two-level premium header:
 * 1) Dark navy top contact bar with phone, email, timings, and social circles.
 * 2) Sticky white translucent glass navbar with original KD logo and dropdown menu.
 */
export default function Header({ activeSection, onSelectNav, onOpenTreatments }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    onSelectNav(item);
  };

  return (
    <header className="site-header">
      {/* Level 1: Top Contact Bar */}
      <div className="top-contact-bar">
        <div className="dental-container top-contact-inner">
          <div className="top-contact-items">
            <a href={CLINIC_INFO.phonePrimaryHref} className="top-contact-item">
              <Phone size={14} strokeWidth={2.2} />
              <span>{CLINIC_INFO.phonePrimary}</span>
            </a>
            <span className="top-contact-sep" aria-hidden="true" />
            <a href={`mailto:${CLINIC_INFO.emailHeader}`} className="top-contact-item">
              <Mail size={14} strokeWidth={2.2} />
              <span>{CLINIC_INFO.emailHeader}</span>
            </a>
            <span className="top-contact-sep" aria-hidden="true" />
            <span className="top-contact-item">
              <Clock size={14} strokeWidth={2.2} />
              <span>{CLINIC_INFO.timings}</span>
            </span>
          </div>

          <div className="top-social-list" aria-label="Clinic Social Media Links">
            <a
              href={CLINIC_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle social-fb"
              aria-label="Facebook"
            >
              f
            </a>
            <a
              href={CLINIC_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle social-in"
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href={CLINIC_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle social-ig"
              aria-label="Instagram"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href={CLINIC_INFO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle social-yt"
              aria-label="YouTube"
            >
              ▶
            </a>
          </div>
        </div>
      </div>

      {/* Level 2: Sticky White Glass Navigation Bar */}
      <nav
        className={`main-navbar ${scrolled ? 'is-scrolled' : ''}`}
        aria-label="Primary Navigation"
      >
        <div className="dental-container navbar-inner">
          <a
            href="#hero"
            className="brand-lockup"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(NAV_ITEMS[0]);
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
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              if (item.hasDropdown) {
                return (
                  <li
                    key={item.label}
                    className="nav-item"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      onClick={() => handleNavClick(item)}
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
                                handleNavClick(item);
                              }}
                            >
                              <span>{title}</span>
                            </button>
                          ))}
                          <button
                            type="button"
                            className="dropdown-item-btn"
                            style={{ color: '#D92525', borderTop: '1px solid #E2EEFF', marginTop: 4 }}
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
                <li key={item.label} className="nav-item">
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                  >
                    {item.id === 'hero' && <Home size={14} strokeWidth={2.4} />}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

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
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item);
                      }}
                    >
                      <span>{item.label}</span>
                      {item.hasDropdown && <ChevronDown size={16} />}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
