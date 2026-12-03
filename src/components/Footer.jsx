import { Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

/**
 * Deep Navy Blue Contact Footer matching the reference layout:
 * Original KD logo badge, phone numbers, email addresses, complete Viman Nagar
 * clinic address, social media icons, and copyright — with NO navigation bar.
 */
export default function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="dental-container">
        <div className="footer-main-row">
          {/* Section 1: Brand Logo + Clinic Name */}
          <div className="footer-brand">
            <div className="footer-logo-badge">
              <img src={CLINIC_INFO.logo} alt="Dr. Kadu's Dental & Orthodontic Clinic Logo" />
            </div>
            <div className="footer-brand-name">
              <div>{CLINIC_INFO.shortNameLine1}</div>
              <div>{CLINIC_INFO.shortNameLine2}</div>
            </div>
          </div>

          {/* Section 2: Phone Numbers */}
          <div className="footer-info-col">
            <span className="footer-icon-circle" aria-hidden="true">
              <Phone size={15} strokeWidth={2.3} />
            </span>
            <div className="footer-info-stack">
              <a href={CLINIC_INFO.phonePrimaryHref}>{CLINIC_INFO.phonePrimary}</a>
              <a href={CLINIC_INFO.phoneSecondaryHref}>{CLINIC_INFO.phoneSecondary}</a>
            </div>
          </div>

          {/* Section 3: Email Addresses */}
          <div className="footer-info-col">
            <span className="footer-icon-circle" aria-hidden="true">
              <Mail size={15} strokeWidth={2.3} />
            </span>
            <div className="footer-info-stack">
              <a href={`mailto:${CLINIC_INFO.emailHeader}`}>{CLINIC_INFO.emailHeader}</a>
              <a href={`mailto:${CLINIC_INFO.emailFooter}`}>{CLINIC_INFO.emailFooter}</a>
            </div>
          </div>

          {/* Section 4: Complete Clinic Address */}
          <div className="footer-info-col">
            <span className="footer-icon-circle" aria-hidden="true">
              <MapPin size={15} strokeWidth={2.3} />
            </span>
            <div className="footer-address-text">{CLINIC_INFO.address}.</div>
          </div>

          {/* Section 5: Social Media Icons */}
          <div className="footer-socials" aria-label="Footer Social Media Links">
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
              className="social-circle social-yt"
              aria-label="YouTube"
            >
              ▶
            </a>
          </div>
        </div>

        <div className="footer-glow-line" aria-hidden="true" />

        <div className="footer-bottom-bar">
          <div>
            © {new Date().getFullYear()} Dr. Kadu&apos;s Dental &amp; Orthodontic Clinic. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
