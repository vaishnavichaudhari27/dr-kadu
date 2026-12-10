import { ArrowRight, UserRound } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/clinicData';
import DoctorCredentials from './DoctorCredentials';

export default function DoctorInfo({ onReadMore }) {
  return (
    <div className="dp-center-col">
      {/* Eyebrow Badge */}
      <div className="dp-eyebrow-row dp-reveal">
        <span className="dp-red-line" aria-hidden="true" />
        <span className="dp-eyebrow-pill">
          <UserRound size={15} strokeWidth={2.1} />
          <span>{DOCTOR_PROFILE.eyebrow}</span>
        </span>
        <span className="dp-red-line is-right" aria-hidden="true" />
      </div>

      {/* Large Navy + Red Doctor Name */}
      <h2 className="dp-name dp-reveal">
        Dr. Preeti <span>Kadu</span>
      </h2>

      {/* Specialization Pill + Red Accent */}
      <div className="dp-spec-row dp-reveal">
        <span className="dp-spec-pill">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 3.5C4.8 3.5 3 5.5 3 8c0 2.7 1.2 4.4 2 6.8.6 1.8.8 4.8 2.4 5.2 1.2.4 2-1.2 2.6-3.2.5-1.5 1.1-2.4 2-2.4s1.5.9 2 2.4c.6 2 1.4 3.6 2.6 3.2 1.6-.4 1.8-3.4 2.4-5.2.8-2.4 2-4.1 2-6.8 0-2.5-1.8-4.5-4-4.5-1.8 0-3.2.9-5 .9s-3.2-.9-5-.9z" />
          </svg>
          <span>{DOCTOR_PROFILE.role}</span>
        </span>
        <span className="dp-spec-slash" aria-hidden="true" />
        <span className="dp-spec-line" aria-hidden="true" />
      </div>

      {/* Description with Left Red Accent Bar */}
      <p className="dp-bio dp-reveal">{DOCTOR_PROFILE.shortBio}</p>

      {/* Three Horizontal Credential Cards */}
      <DoctorCredentials />

      {/* Centered Read More CTA */}
      <div className="dp-cta-wrap dp-reveal">
        <button type="button" className="dp-read-more-btn" onClick={onReadMore}>
          <span>Read More</span>
          <ArrowRight size={17} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
