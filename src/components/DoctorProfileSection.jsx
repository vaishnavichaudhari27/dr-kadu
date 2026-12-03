import { motion } from 'framer-motion';
import { ArrowRight, Award, Smile, Sparkles } from 'lucide-react';
import { DOCTOR_PROFILE, HERO_DATA } from '../data/clinicData';

/**
 * Split-layout Doctor Profile section featuring Dr. Preeti Kadu's circular portrait
 * with Red-to-Royal-Blue gradient ring, 16+ Years badge, 3 horizontal highlight items,
 * and modern dental clinic interior backdrop.
 */
export default function DoctorProfileSection({ onReadMore }) {
  const nameParts = DOCTOR_PROFILE.name.split(' ');
  const firstName = nameParts.slice(0, 2).join(' ');
  const lastName = nameParts.slice(2).join(' ');

  return (
    <section id="doctor" className="doctor-section">
      <img
        src="/dental-assets/doctor-clinic-interior.png"
        alt=""
        className="doctor-bg-clinic"
        aria-hidden="true"
      />
      <div className="doctor-wave-overlay" aria-hidden="true" />

      <div className="dental-container">
        <div className="doctor-grid">
          {/* Left: Circular Portrait + Red-to-Blue Gradient Ring + 16+ Years Badge */}
          <div className="doctor-portrait-col reveal-up">
            <div className="doctor-circle-outer">
              <div className="doctor-circle-inner">
                <img
                  src={HERO_DATA.doctorImage}
                  alt="Dr. Preeti Kadu - Chief Dentist at Dr. Kadu's Dental & Orthodontic Clinic"
                  className="doctor-circle-img"
                />
              </div>

              <div className="doctor-exp-oval">
                <span>16+ Years</span>
                <small>of Experience</small>
              </div>

              <div className="doctor-tooth-badge" aria-hidden="true">
                <img src="/dental-assets/icon-tooth.png" alt="" />
              </div>
            </div>
          </div>

          {/* Right: Biography, 3 Highlights & Read More */}
          <div className="doctor-content-col reveal-up">
            <span className="eyebrow-pill">
              <img src="/dental-assets/icon-tooth.png" alt="" className="eyebrow-pill-icon" />
              <span>{DOCTOR_PROFILE.eyebrow}</span>
            </span>

            <h2 className="doctor-name">
              {firstName} <span>{lastName}</span>
            </h2>
            <p className="doctor-role">{DOCTOR_PROFILE.role}</p>
            <div className="doctor-role-underline" aria-hidden="true" />

            <p className="doctor-bio">{DOCTOR_PROFILE.shortBio}</p>

            {/* 3 Horizontal Highlights */}
            <div className="doctor-highlights-strip">
              <div className="doctor-highlight-item">
                <div className="doctor-highlight-icon">
                  <Award size={22} strokeWidth={1.9} />
                </div>
                <div className="doctor-highlight-text">
                  <strong>16+</strong>
                  <span>Years of Experience</span>
                </div>
              </div>

              <div className="doctor-highlight-item">
                <div className="doctor-highlight-icon">
                  <Sparkles size={22} strokeWidth={1.9} />
                </div>
                <div className="doctor-highlight-text">
                  <strong>Orthodontics</strong>
                  <span>Specialist</span>
                </div>
              </div>

              <div className="doctor-highlight-item">
                <div className="doctor-highlight-icon">
                  <Smile size={22} strokeWidth={1.9} />
                </div>
                <div className="doctor-highlight-text">
                  <strong>Certified</strong>
                  <span>Clear Aligner Practitioner</span>
                </div>
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-read-more"
              onClick={onReadMore}
            >
              <span>Read More</span>
              <ArrowRight size={17} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom Red & Royal Blue Curved Wave */}
      <div className="doctor-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0,45 C420,10 920,78 1440,22 L1440,70 L0,70 Z"
            fill="#D92525"
            opacity="0.88"
          />
          <path
            d="M0,54 C480,22 960,84 1440,38 L1440,70 L0,70 Z"
            fill="#073B78"
          />
          <path
            d="M0,62 C520,42 1020,86 1440,56 L1440,70 L0,70 Z"
            fill="#F5F9FF"
          />
        </svg>
      </div>
    </section>
  );
}
