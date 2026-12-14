import { HERO_DATA } from '../data/clinicData';
import HeroFeatures from './HeroFeatures';
import HeroButtons from './HeroButtons';
import StatisticsPanel from './StatisticsPanel';

/**
 * Full-viewport (1600x760 wide desktop) hero section matching
 * the exact reference screenshot composition with pastel gradient background.
 */
export default function HeroSection({ onBookAppointment, onViewTreatments }) {
  return (
    <section id="hero" className="hero-section">
      {/* Full-bleed Composite Hero Background (Pastel Waves + Clinic + Dr. Preeti Kadu) */}
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          src="/dental-assets/hero-bg-composite.jpg"
          alt=""
          className="hero-composite-bg-img"
        />
      </div>

      {/* Main 2-Column Composition + Bottom Statistics Panel */}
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

          {/* RIGHT: Mobile-only clear doctor portrait (hidden on desktop) */}
          <div className="hero-right">
            <img
              src={HERO_DATA.doctorImage}
              alt="Dr. Preeti Kadu - Cosmetic and Aesthetic Dentist"
              className="hero-mobile-doctor-img"
            />
          </div>
        </div>

        {/* BOTTOM: Wide Rounded Navy Blue Statistics Bar */}
        <StatisticsPanel />
      </div>
    </section>
  );
}
