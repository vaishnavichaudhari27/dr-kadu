import { Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS } from '../data/clinicData';

/**
 * Dark navy footer matching the reference layout with original KD logo badge,
 * phone numbers, email, complete Viman Nagar clinic address, quick links, and socials.
 */
export default function Footer({ onSelectNav }) {
  return (
    <footer id="footer" className="site-footer">
      <div className="dental-container">
        <div className="footer-main-row">
          {/* Brand Logo + Clinic Name */}
          <div className="footer-brand">
            <div className="footer-logo-badge">
              <img src={CLINIC_INFO.logo} alt="Dr. Kadu Dental Clinic Logo" />
            </div>
            <div className="footer-brand-name">
              <div>{CLINIC_INFO.footerNameLine1}</div>
              <div>{CLINIC_INFO.footerNameLine2}</div>
            </div>
          </div>

          {/* Phone Numbers */}
          <div className="footer-info-col">
            <Phone size={18} />
            <div className="footer-info-stack">
              <a href={CLINIC_INFO.phonePrimaryHref}>{CLINIC_INFO.phonePrimary}</a>
              <a href={CLINIC_INFO.phoneSecondaryHref}>{CLINIC_INFO.phoneSecondary}</a>
            </div>
          </div>

          {/* Email */}
          <div className="footer-info-col">
            <Mail size={18} />
            <div className="footer-info-stack">
              <a href={`mailto:${CLINIC_INFO.emailFooter}`}>{CLINIC_INFO.emailFooter}</a>
              <a href={`mailto:${CLINIC_INFO.emailHeader}`} style={{ fontSize: '12px', opacity: 0.78 }}>
                {CLINIC_INFO.emailHeader}
              </a>
            </div>
          </div>

          {/* Complete Clinic Address */}
          <div className="footer-info-col">
            <MapPin size={18} />
            <div>{CLINIC_INFO.address}</div>
          </div>

          {/* Social Links */}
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
              href={CLINIC_INFO.socials.quora}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle social-ig"
              aria-label="Quora"
            >
              Q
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

        <div className="footer-bottom-bar">
          <div className="footer-quick-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectNav(item);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div>
            © {new Date().getFullYear()} Dr. Kadu&apos;s Dental &amp; Orthodontic Clinic. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
