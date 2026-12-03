import { HERO_DATA } from '../data/clinicData';
import DoctorInfoCard from './DoctorInfoCard';

export default function DoctorPortrait() {
  return (
    <div className="hero-right">
      <div className="hero-portal-wrap hero-portrait-anim">
        <div className="hero-glow-circle">
          <div className="hero-portrait-frame">
            <img
              src={HERO_DATA.doctorImage}
              alt="Dr. Preeti Kadu - Cosmetic and Aesthetic Dentist in Viman Nagar, Pune"
              className="hero-doctor-img"
            />
          </div>
        </div>

        {/* Decorative Signature-Style Text */}
        <div className="hero-signature-wrap" aria-hidden="true">
          <span className="hero-signature">Dr. Preeti Kadu</span>
          <svg viewBox="0 0 180 14" fill="none" className="hero-signature-line">
            <path
              d="M4 10C55 3 125 3 176 7"
              stroke="#D92525"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <DoctorInfoCard />
      </div>
    </div>
  );
}
