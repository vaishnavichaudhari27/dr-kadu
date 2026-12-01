import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HOME_TREATMENTS } from '../data/clinicData';

function TiltTreatmentCard({ treatment, onSelect }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <article
      ref={cardRef}
      className="treatment-card stagger-card"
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
    </article>
  );
}

/**
 * Treatments section featuring 10 high-impact dental care cards in a 5x2 grid
 * with 3D tilt hover, image zoom, and glowing cyan borders.
 */
export default function TreatmentsSection({ onSelectTreatment, onViewAll }) {
  return (
    <section id="treatments" className="treatments-section">
      <div className="dental-container">
        <div className="section-header-center reveal-up">
          <span className="eyebrow-pill">OUR SERVICES</span>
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
          {HOME_TREATMENTS.map((treatment) => (
            <TiltTreatmentCard
              key={treatment.id}
              treatment={treatment}
              onSelect={onSelectTreatment}
            />
          ))}
        </div>

        <div className="treatments-cta-wrap reveal-up">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-navy-pill"
            onClick={onViewAll}
          >
            <span>View All Treatments</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
