import { Award, Check } from 'lucide-react';
import { HERO_DATA } from '../data/clinicData';

export default function DoctorInfoCard() {
  return (
    <div className="doctor-badge-stack hero-card-anim">
      <div className="hero-glass-card">
        <div className="hero-card-tooth-badge" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 3C4.8 3 3 5 3 7.5c0 2.7 1.2 4.4 2 6.8.6 1.8.8 5 2.4 5.5 1.3.4 2.1-1.3 2.8-3.4.5-1.5 1.1-2.4 1.8-2.4s1.3.9 1.8 2.4c.7 2.1 1.5 3.8 2.8 3.4 1.6-.5 1.8-3.7 2.4-5.5.8-2.4 2-4.1 2-6.8C21 5 19.2 3 17 3c-1.8 0-3.2.9-5 .9S8.8 3 7 3z" />
          </svg>
        </div>
        <div className="hero-card-info">
          <div className="hero-card-name-row">
            <span className="hero-card-name">{HERO_DATA.doctorName}</span>
            <span className="hero-verified-dot" aria-label="Verified Specialist">
              <Check size={11} strokeWidth={3.2} />
            </span>
          </div>
          <div className="hero-card-role">{HERO_DATA.doctorTitle}</div>
        </div>
      </div>

      <div className="hero-exp-pill">
        <Award size={15} strokeWidth={2.3} />
        <span>{HERO_DATA.doctorBadge}</span>
      </div>
    </div>
  );
}
