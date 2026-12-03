import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  Check,
  ChevronRight,
  Cpu,
  HeartHandshake,
  Play,
  Users,
} from 'lucide-react';
import {
  CLINIC_STATS,
  HERO_DATA,
  HERO_QUICK_SERVICES,
} from '../data/clinicData';

const FEATURE_ICONS = {
  team: Users,
  tech: Cpu,
  care: HeartHandshake,
};

function AnimatedCounter({
  target,
  suffix = '',
  decimals = 0,
  formatLocale = false,
  active,
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1400;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : formatLocale
        ? Math.round(display).toLocaleString('en-US')
        : Math.round(display).toString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Hero section matching the reference layout with KD Logo Red, Royal Blue,
 * and White branding, 3D orthodontic tooth, untouched Dr. Preeti Kadu portrait,
 * statistics bar, and quick-service preview strip.
 */
export default function HeroSection({ onBookAppointment, onSelectQuickService }) {
  const statsRef = useRef(null);
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleViewTreatments = () => {
    const target = document.getElementById('treatments');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      {/* Light Clinic Interior Backdrop & Soft Blue/Red Glows */}
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          src="/dental-assets/hero-clinic-interior.png"
          alt=""
          className="hero-bg-image hero-parallax"
        />
        <img
          src="/dental-assets/hero-bokeh-bg.png"
          alt=""
          className="hero-bg-bokeh"
        />
      </div>

      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="dental-container">
        <div className="hero-grid">
          {/* Left Hero Copy & CTAs */}
          <div className="hero-left">
            <div className="hero-eyebrow hero-reveal">{HERO_DATA.eyebrow}</div>

            <h1 className="hero-title hero-reveal">
              {HERO_DATA.titleLine1}
              <br />
              {HERO_DATA.titleLine2}
              <br />
              {HERO_DATA.titleLine3Before}{' '}
              <span className="hero-title-red">
                {HERO_DATA.titleLine3Red}
                <svg
                  viewBox="0 0 240 22"
                  fill="none"
                  className="hero-smile-curve"
                  aria-hidden="true"
                >
                  <path
                    d="M6 15C72 3 168 3 234 14"
                    stroke="#D92525"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-subtitle hero-reveal">{HERO_DATA.subtitle}</p>

            {/* Three Horizontal Feature Highlights */}
            <div className="hero-features hero-reveal">
              {HERO_DATA.features.map((feat) => {
                const IconComp = FEATURE_ICONS[feat.id];
                return (
                  <div key={feat.id} className="hero-feature-item">
                    <div className="hero-feature-icon">
                      <IconComp size={19} strokeWidth={2.1} />
                    </div>
                    <div className="hero-feature-text">
                      <span>{feat.line1}</span>
                      <span>{feat.line2}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dual CTA Buttons */}
            <div className="hero-cta-row hero-reveal">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-book-red"
                onClick={onBookAppointment}
              >
                <Calendar size={17} />
                <span>Book An Appointment</span>
                <ChevronRight size={17} strokeWidth={2.6} />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-view-treatments"
                onClick={handleViewTreatments}
              >
                <span>View Treatments</span>
                <span className="btn-play-circle">
                  <Play size={11} fill="currentColor" />
                </span>
              </motion.button>
            </div>
          </div>

          {/* Right Column: 3D Tooth + Untouched Original Dr. Preeti Kadu Circular Portrait */}
          <div className="hero-right hero-reveal">
            <div className="hero-visual-stage">
              {/* 3D Orthodontic Tooth on Pedestal */}
              <motion.div
                className="hero-3d-tooth-wrap"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src="/dental-assets/tooth-braces-3d.png"
                  alt="3D Orthodontic Tooth"
                  className="hero-3d-tooth-img"
                />
              </motion.div>

              {/* Circular Doctor Portrait with Red-to-Blue Glowing Border */}
              <div className="hero-portal-wrap">
                <div className="hero-glow-circle">
                  <div className="hero-portrait-frame">
                    <img
                      src={HERO_DATA.doctorImage}
                      alt="Dr. Preeti Kadu - Cosmetic and Aesthetic Dentist in Viman Nagar, Pune"
                      className="hero-doctor-img"
                    />
                  </div>
                </div>

                {/* Signature */}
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

                {/* Floating White Info Card */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.6 }}
                  className="hero-glass-card"
                >
                  <div className="hero-card-tooth-badge">
                    <img
                      src="/dental-assets/icon-tooth.png"
                      alt=""
                      className="hero-card-badge-icon"
                    />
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
                </motion.div>

                {/* Blue Experience Badge */}
                <div className="hero-exp-pill">
                  <Award size={15} strokeWidth={2.3} />
                  <span>{HERO_DATA.doctorBadge}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Single Wide Statistics Container */}
        <div ref={statsRef} className="stats-bar-wrap hero-reveal">
          <div className="stats-glass-bar">
            {CLINIC_STATS.map((stat) => (
              <div key={stat.id} className="stat-item">
                <div className="stat-icon-wrap">
                  <img src={stat.icon} alt="" className="stat-icon-img" />
                </div>
                <div className="stat-text">
                  <div className="stat-value-row">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      formatLocale={stat.formatLocale}
                      active={statsInView}
                    />
                    {stat.hasStar && (
                      <span className="stat-stars-inline" aria-label="5 stars">
                        ★★★★★
                      </span>
                    )}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Quick Treatment Preview Cards (as in Hero Reference) */}
        <div className="hero-quick-strip hero-reveal">
          {HERO_QUICK_SERVICES.map((svc) => (
            <button
              key={svc.id}
              type="button"
              className="hero-quick-card"
              onClick={() =>
                onSelectQuickService
                  ? onSelectQuickService(svc.id)
                  : handleViewTreatments()
              }
            >
              <div className="hero-quick-thumb-wrap">
                <img src={svc.image} alt={svc.title} className="hero-quick-thumb" />
              </div>
              <div className="hero-quick-meta">
                <span className="hero-quick-icon">
                  <img src={svc.icon} alt="" />
                </span>
                <div className="hero-quick-text">
                  <span className="hero-quick-title">{svc.title}</span>
                  <span className="hero-quick-line2">{svc.line2}</span>
                  {svc.subtitle && (
                    <span className="hero-quick-sub">{svc.subtitle}</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Curved Red & Royal Blue Wave at Bottom of Hero */}
      <div className="hero-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,45 C320,105 680,-10 1080,68 C1260,102 1370,65 1440,28 L1440,120 L0,120 Z"
            fill="url(#heroRedWave)"
            opacity="0.92"
          />
          <path
            d="M0,62 C360,118 760,12 1140,78 C1290,104 1385,78 1440,52 L1440,120 L0,120 Z"
            fill="url(#heroBlueWave)"
          />
          <path
            d="M0,96 C420,122 960,82 1440,102 L1440,120 L0,120 Z"
            fill="#FAFCFF"
          />
          <defs>
            <linearGradient id="heroRedWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0878D1" />
              <stop offset="55%" stopColor="#D92525" />
              <stop offset="100%" stopColor="#B01818" />
            </linearGradient>
            <linearGradient id="heroBlueWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#073B78" />
              <stop offset="50%" stopColor="#0878D1" />
              <stop offset="100%" stopColor="#073B78" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
