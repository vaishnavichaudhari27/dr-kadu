import React from 'react';
import {
  Award,
  Calendar,
  CalendarClock,
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Phone,
  Stethoscope,
  Users,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import './GlobalFooter.css';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about/' },
  { label: 'Treatments', path: '/treatments/' },
  { label: 'Blog', path: '/blog/' },
  { label: 'News', path: '/news/' },
  { label: 'Events', path: '/events/' },
  { label: 'Smile Gallery', path: '/smile-gallery/' },
  { label: 'Testimonials', path: '/testimonial/' },
  { label: 'Contact Us', path: '/contact/' },
];

const TREATMENT_LINKS = [
  { label: 'Orthodontic Treatment', path: '/orthodontic-braces-treatment/' },
  { label: 'Dental Implants', path: '/dental-implant/' },
  { label: 'Clear Aligners', path: '/invisalign-treatment/' },
  { label: 'Root Canal Treatment', path: '/root-canal-treatment/' },
  { label: 'Teeth Whitening', path: '/teeth-whitening/' },
  { label: 'Wisdom Tooth Extraction', path: '/oral-surgery/' },
  { label: 'Cosmetic Dentistry', path: '/cosmetic-dentistry/' },
  { label: 'Child Dentistry', path: '/child-dental-treatment/' },
  { label: 'More Treatments', path: '/treatments/' },
];

export default function GlobalFooter({ onNavigate }) {
  return (
    <footer id="footer" className="gf-footer">
      <div className="gf-container">
        <div className="gf-grid">
          {/* Column 1: Clinic Branding */}
          <div>
            <div className="gf-brand-row">
              <img
                src={CLINIC_INFO.logo}
                alt="Dr. Kadu's Dental & Orthodontic Clinic Logo"
                className="gf-logo"
              />
              <div className="gf-brand-name">
                Dr. Kadu&apos;s Dental
                <br />
                &amp; Orthodontic Clinic
              </div>
            </div>
            <p className="gf-intro">
              A trusted dental care center in Viman Nagar, Pune, offering comprehensive dental treatments with advanced technology and a patient-centric approach.
            </p>
            <div className="gf-socials" aria-label="Social Media Links">
              <a
                href={CLINIC_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="gf-social-btn gf-fb"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href={CLINIC_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="gf-social-btn gf-in"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href={CLINIC_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="gf-social-btn gf-ig"
                aria-label="Instagram"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={CLINIC_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="gf-social-btn gf-yt"
                aria-label="YouTube"
              >
                ▶
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="gf-col-divided">
            <h3 className="gf-heading">Quick Links</h3>
            <ul className="gf-link-list">
              {QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    className="gf-link-btn"
                    onClick={() => onNavigate(item.path)}
                  >
                    <ChevronRight size={14} color="#d92332" strokeWidth={2.5} />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Treatments */}
          <div className="gf-col-divided">
            <h3 className="gf-heading">Our Treatments</h3>
            <ul className="gf-link-list">
              {TREATMENT_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className="gf-link-btn"
                    onClick={() => onNavigate(item.path)}
                  >
                    <ChevronRight size={14} color="#d92332" strokeWidth={2.5} />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="gf-col-divided">
            <h3 className="gf-heading">Contact Information</h3>
            <div className="gf-contact-list">
              <div className="gf-contact-item">
                <Phone size={18} color="#d92332" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <a href={CLINIC_INFO.phonePrimaryHref}>{CLINIC_INFO.phonePrimary}</a>
                  <a href={CLINIC_INFO.phoneSecondaryHref}>{CLINIC_INFO.phoneSecondary}</a>
                </div>
              </div>

              <div className="gf-contact-item">
                <Mail size={18} color="#d92332" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <a href={`mailto:${CLINIC_INFO.emailHeader}`}>{CLINIC_INFO.emailHeader}</a>
                  <a href={`mailto:${CLINIC_INFO.emailFooter}`}>{CLINIC_INFO.emailFooter}</a>
                </div>
              </div>

              <div className="gf-contact-item">
                <MapPin size={18} color="#d92332" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>Flat No. 103, Second Floor, Lunkad Plaza, Viman Nagar, Pune – 411014.</div>
              </div>
            </div>
          </div>

          {/* Column 5: Clinic Timings */}
          <div>
            <div className="gf-timings-box">
              <h3 className="gf-timings-title">
                <CalendarClock size={20} color="#173477" />
                <span>Clinic Timings</span>
              </h3>
              <div className="gf-timing-row">
                <Calendar size={16} color="#173477" style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong style={{ color: '#173477' }}>Monday – Saturday</strong>
                  <div>10:30 AM – 2:30 PM</div>
                  <div>5:30 PM – 9:00 PM</div>
                </div>
              </div>
              <div className="gf-timing-row">
                <Calendar size={16} color="#173477" style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong style={{ color: '#173477' }}>Sunday</strong>
                  <div>By Appointment Only</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip Bar */}
        <div className="gf-trust-strip">
          <div className="gf-trust-item">
            <Stethoscope size={20} color="#173477" />
            <span>
              <span style={{ color: '#d92332' }}>16+</span> Years of Experience
            </span>
          </div>
          <div className="gf-trust-item">
            <Award size={20} color="#d92332" />
            <span>Advanced Technology</span>
          </div>
          <div className="gf-trust-item">
            <Users size={20} color="#d92332" />
            <span>Expert Dental Team</span>
          </div>
          <div className="gf-trust-item">
            <Heart size={20} color="#d92332" />
            <span>Patient-Centric Care</span>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="gf-bottom-bar">
        <div className="gf-container gf-bottom-inner">
          <div>
            © {new Date().getFullYear()} Dr. Kadu&apos;s Dental &amp; Orthodontic Clinic. All Rights Reserved.
          </div>
          <div className="gf-bottom-links">
            <a
              href="/about/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about/');
              }}
            >
              Privacy Policy
            </a>
            <span>|</span>
            <a
              href="/contact/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact/');
              }}
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
