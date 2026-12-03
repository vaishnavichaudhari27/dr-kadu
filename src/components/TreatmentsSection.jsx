import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HOME_TREATMENTS } from '../data/clinicData';

function TiltTreatmentCard({ treatment, index, onSelect }) {
  const cardRef = useRef(null);
  const isRedAccent = index % 2 === 0;
  const staggerClass =
    index === 4
      ? 'is-stagger-raised-top'
      : index === 8
        ? 'is-stagger-raised-bottom'
        : '';

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-8px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      className={`treatment-card stagger-card ${isRedAccent ? 'accent-red' : 'accent-blue'} ${staggerClass}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(treatment)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(treatment);
        }
      }}
    >
      <div className="treatment-thumb-wrap">
        <img
          src={treatment.image}
          alt={treatment.title}
          loading="lazy"
          className="treatment-thumb"
        />
      </div>

      <div className="treatment-card-body">
        <div className="treatment-icon-badge">
          <img src={treatment.icon} alt="" />
        </div>
        <div className="treatment-meta">
          <h3 className="treatment-title">{treatment.title}</h3>
          {treatment.subtitle && (
            <span className="treatment-subtitle">{treatment.subtitle}</span>
          )}
        </div>
      </div>

      <p className="treatment-desc">{treatment.shortDesc}</p>

      <div className="treatment-card-arrow" aria-hidden="true">
        <ArrowRight size={13} strokeWidth={2.6} />
      </div>
    </article>
  );
}

/**
 * Treatments section featuring the exact staggered 5-column layout,
 * KD Red/Royal Blue/White branding, overlapping circular icons,
 * and 3D hover effects.
 */
export default function TreatmentsSection({ onSelectTreatment, onViewAll }) {
  return (
    <section id="treatments" className="treatments-section">
      {/* Subtle Decorative Corner Graphics */}
      <img
        src="/dental-assets/tooth-braces-3d.png"
        alt=""
        className="treatments-deco-left"
        aria-hidden="true"
      />
      <img
        src="/dental-assets/dental-mirror-closeup.png"
        alt=""
        className="treatments-deco-right"
        aria-hidden="true"
      />

      <div className="dental-container">
        <div className="section-header-center reveal-up">
          <span className="eyebrow-pill">
            <img src="/dental-assets/icon-tooth.png" alt="" className="eyebrow-pill-icon" />
            <span>OUR SERVICES</span>
          </span>
          <div className="heading-flanked">
            <span className="heading-line" aria-hidden="true" />
            <h2 className="section-title-dark">
              Treatments <span>We Offer</span>
            </h2>
            <span className="heading-line is-right" aria-hidden="true" />
          </div>
          <p className="section-subtitle-dark">
            Comprehensive dental solutions with advanced technology for a healthy and beautiful smile.
          </p>
        </div>

        <div className="treatments-grid stagger-grid">
          {HOME_TREATMENTS.map((treatment, idx) => (
            <TiltTreatmentCard
              key={treatment.id}
              treatment={treatment}
              index={idx}
              onSelect={onSelectTreatment}
            />
          ))}
        </div>

        <div className="treatments-cta-wrap reveal-up">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-red-pill"
            onClick={onViewAll}
          >
            <span>View All Treatments</span>
            <span className="btn-white-arrow">
              <ArrowRight size={15} strokeWidth={2.8} />
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
