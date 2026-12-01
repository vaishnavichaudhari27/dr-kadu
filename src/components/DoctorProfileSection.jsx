import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DOCTOR_PROFILE, HERO_DATA } from '../data/clinicData';

/**
 * Split-layout Doctor Profile section featuring Dr. Preeti Kadu's circular portrait
 * with animated cyan glow ring, authentic biography from punedentalcare.com,
 * and modern dental clinic interior backdrop.
 */
export default function DoctorProfileSection({ onReadMore }) {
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
          {/* Left: Circular Portrait + Animated Cyan Glow Ring */}
          <div className="doctor-portrait-col reveal-up">
            <div className="doctor-circle-outer">
              <div className="doctor-circle-inner">
                <img
                  src={HERO_DATA.doctorImage}
                  alt="Dr. Preeti Kadu - Chief Dentist at Dr. Kadu's Dental & Orthodontic Clinic"
                  className="doctor-circle-img"
                />
              </div>
              <div className="doctor-tooth-badge" aria-hidden="true">
                <img src="/dental-assets/icon-tooth.png" alt="" />
              </div>
            </div>
          </div>

          {/* Right: Biography & Read More */}
          <div className="doctor-content-col reveal-up">
            <span className="eyebrow-pill">{DOCTOR_PROFILE.eyebrow}</span>
            <h2 className="doctor-name">{DOCTOR_PROFILE.name}</h2>
            <p className="doctor-role">{DOCTOR_PROFILE.role}</p>
            <p className="doctor-bio">{DOCTOR_PROFILE.shortBio}</p>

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
    </section>
  );
}
