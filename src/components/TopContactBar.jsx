import { Clock, Mail, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function TopContactBar() {
  return (
    <div className="top-contact-bar hero-contact-anim">
      <div className="hero-shell top-contact-inner">
        <div className="top-contact-items">
          <a href={CLINIC_INFO.phonePrimaryHref} className="top-contact-item">
            <Phone size={13} strokeWidth={2.3} className="top-icon-red" />
            <span>{CLINIC_INFO.phonePrimary}</span>
          </a>
          <span className="top-contact-sep" aria-hidden="true" />
          <a href={`mailto:${CLINIC_INFO.emailHeader}`} className="top-contact-item">
            <Mail size={13} strokeWidth={2.3} />
            <span>{CLINIC_INFO.emailHeader}</span>
          </a>
          <span className="top-contact-sep" aria-hidden="true" />
          <span className="top-contact-item">
            <Clock size={13} strokeWidth={2.3} />
            <span>{CLINIC_INFO.timings}</span>
          </span>
        </div>

        <div className="top-social-group">
          <span className="top-follow-label">Follow Us :</span>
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
    </div>
  );
}
