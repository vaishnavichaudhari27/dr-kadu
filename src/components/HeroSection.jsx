import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Check,
  Cpu,
  HeartHandshake,
  Users,
} from 'lucide-react';
import { CLINIC_STATS, HERO_DATA } from '../data/clinicData';

const FEATURE_ICONS = {
  team: Users,
  tech: Cpu,
  care: HeartHandshake,
};

function AnimatedCounter({ target, suffix = '', decimals = 0, formatLocale = false, active }) {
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
 * Full-width cinematic hero section featuring layered dental clinic backdrop,
 * animated cyan glow effects, Dr. Preeti Kadu's untouched original portrait,
 * and the floating glassmorphism statistics bar.
 */
export default function HeroSection({ onBookAppointment }) {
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
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className="hero-section">
      {/* Cinematic Background Video + Clinic Interior & Bokeh Layers */}
      <div className="hero-bg-layer" aria-hidden="true">
        <video
          className="hero-bg-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/dental-assets/hero-clinic-interior.png"
        />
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
              {HERO_DATA.titleLine2Before}{' '}
              <span className="hero-title-muted">{HERO_DATA.titleLine2Accent}</span>
              <br />
              {HERO_DATA.titleLine3White}{' '}
              <span className="hero-title-cyan">
                {HERO_DATA.titleLine3Cyan}
                <svg
                  viewBox="0 0 220 22"
                  fill="none"
                  className="hero-smile-curve"
                  aria-hidden="true"
                >
                  <path
                    d="M8 6C65 21 155 21 212 5"
                    stroke="#D6AD62"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-subtitle hero-reveal">{HERO_DATA.subtitle}</p>

            {/* Three Feature Highlights */}
            <div className="hero-features hero-reveal">
              {HERO_DATA.features.map((feat) => {
                const IconComp = FEATURE_ICONS[feat.id];
                return (
                  <div key={feat.id} className="hero-feature-item">
                    <div className="hero-feature-icon">
                      <IconComp size={20} strokeWidth={2.1} />
                    </div>
                    <div className="hero-feature-text">
                      <span>{feat.line1}</span>
                      <span>{feat.line2}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Primary CTA Button */}
            <div className="hero-cta-row hero-reveal">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-book-glow"
                onClick={onBookAppointment}
              >
                <Calendar size={18} />
                <span>Book An Appointment</span>
              </motion.button>
            </div>
          </div>

          {/* Right Column: Untouched Original Dr. Preeti Kadu Portrait */}
          <div className="hero-right hero-reveal">
            <div className="hero-portal-wrap">
              <div className="hero-glow-arch">
                <div className="hero-portrait-frame">
                  <img
                    src={HERO_DATA.doctorImage}
                    alt="Dr. Preeti Kadu - Cosmetic and Aesthetic Dentist in Viman Nagar, Pune"
                    className="hero-doctor-img"
                  />
                </div>
              </div>

              <span className="hero-signature" aria-hidden="true">
                Dr. Preeti Kadu
              </span>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="hero-glass-card"
              >
                <img
                  src="/dental-assets/icon-tooth.png"
                  alt=""
                  className="hero-card-badge-icon"
                />
                <div className="hero-card-info">
                  <div className="hero-card-name-row">
                    <span className="hero-card-name">{HERO_DATA.doctorName}</span>
                    <span className="hero-verified-dot" aria-label="Verified Specialist">
                      <Check size={12} strokeWidth={3} />
                    </span>
                  </div>
                  <div className="hero-card-role">{HERO_DATA.doctorTitle}</div>
                </div>
              </motion.div>

              <div className="hero-exp-pill">{HERO_DATA.doctorBadge}</div>
            </div>
          </div>
        </div>

        {/* Floating Glassmorphism Statistics Bar */}
        <div ref={statsRef} className="stats-bar-wrap hero-reveal">
          <div className="stats-glass-bar">
            {CLINIC_STATS.map((stat) => (
              <div key={stat.id} className="stat-item">
                <img src={stat.icon} alt="" className="stat-icon-img" />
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
                      <span className="stat-star" aria-label="stars">
                        ★
                      </span>
                    )}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Organic Curved Transition into Treatments Section */}
      <div className="hero-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0,28 C320,74 720,-6 1120,44 C1280,62 1380,46 1440,32 L1440,70 L0,70 Z"
            fill="#FFFDF7"
          />
        </svg>
      </div>
    </section>
  );
}
