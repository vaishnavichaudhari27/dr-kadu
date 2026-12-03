import { HERO_DATA } from '../data/clinicData';
import HeroFeatures from './HeroFeatures';
import HeroButtons from './HeroButtons';
import DentalVisual from './DentalVisual';
import DoctorPortrait from './DoctorPortrait';
import StatisticsPanel from './StatisticsPanel';

/**
 * Full-viewport (1440x900 single-screen) cinematic hero section matching
 * the exact reference screenshot composition.
 */
export default function HeroSection({ onBookAppointment, onViewTreatments }) {
  return (
    <section id="hero" className="hero-section">
      {/* Real Dental Clinic Interior Photograph Background */}
      <div className="hero-bg-layer" aria-hidden="true">
        <div className="hero-bg-photo hero-parallax" />
        <div className="hero-overlay" />
        <div className="hero-light-streak streak-1" />
        <div className="hero-light-streak streak-2" />
        <div className="hero-particle p-1" />
        <div className="hero-particle p-2" />
        <div className="hero-particle p-3" />
      </div>

      {/* Main 3-Column Composition + Bottom Statistics Panel */}
      <div className="hero-shell hero-inner-layout">
        <div className="hero-grid">
          {/* LEFT: Eyebrow, Heading, Subtitle, Features, CTAs */}
          <div className="hero-left">
            <div className="hero-eyebrow hero-line-anim">
              <span>{HERO_DATA.eyebrow}</span>
              <span className="hero-eyebrow-line" aria-hidden="true" />
            </div>

            <h1 className="hero-title hero-line-anim">
              <span className="hero-title-line">{HERO_DATA.titleLine1}</span>
              <span className="hero-title-line">{HERO_DATA.titleLine2}</span>
              <span className="hero-title-line">
                {HERO_DATA.titleLine3Before}{' '}
                <span className="hero-dentistry-pill">{HERO_DATA.titleLine3Red}</span>
              </span>
            </h1>

            <p className="hero-subtitle hero-sub-anim">{HERO_DATA.subtitle}</p>

            <HeroFeatures />

            <HeroButtons
              onBookAppointment={onBookAppointment}
              onViewTreatments={onViewTreatments}
            />
          </div>

          {/* CENTER: 3D Braces Tooth Visual */}
          <DentalVisual />

          {/* RIGHT: Dr. Preeti Kadu Circular Portrait + Floating Badges */}
          <DoctorPortrait />
        </div>

        {/* BOTTOM: Single-Screen Transparent Blue Glass Statistics Panel */}
        <StatisticsPanel />
      </div>

      {/* Sweeping Red-White-Blue Decorative Corner Waves */}
      <div className="hero-wave-left" aria-hidden="true">
        <svg viewBox="0 0 380 140" preserveAspectRatio="none">
          <path d="M0,18 C110,48 220,96 360,140 L0,140 Z" fill="#D92525" />
          <path d="M0,44 C95,68 190,104 300,140 L0,140 Z" fill="#FFFFFF" opacity="0.92" />
          <path d="M0,66 C85,84 160,112 245,140 L0,140 Z" fill="#0878D1" />
        </svg>
      </div>

      <div className="hero-wave-right" aria-hidden="true">
        <svg viewBox="0 0 420 180" preserveAspectRatio="none">
          <path d="M420,10 C300,60 180,120 20,180 L420,180 Z" fill="#D92525" opacity="0.92" />
          <path d="M420,42 C310,84 200,132 70,180 L420,180 Z" fill="#FFFFFF" opacity="0.9" />
          <path d="M420,76 C320,110 220,146 120,180 L420,180 Z" fill="#0878D1" />
        </svg>
      </div>
    </section>
  );
}
