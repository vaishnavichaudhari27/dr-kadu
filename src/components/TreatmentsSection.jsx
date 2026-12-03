import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { HOME_TREATMENTS } from '../data/clinicData';
import './TreatmentsSection.css';

gsap.registerPlugin(ScrollTrigger);

const SIX_TREATMENTS = [
  {
    id: 'orthodontic-treatment',
    title: 'Orthodontic Treatment',
    subtitle: '(Braces & Aligners)',
    image: '/dental-assets/treatment-orthodontic.png',
    desc: 'Straighten misaligned teeth and achieve a confident, healthy smile.',
    iconType: 'braces',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    subtitle: '',
    image: '/dental-assets/treatment-implants.png',
    desc: 'A long-lasting, natural-looking solution to replace missing teeth.',
    iconType: 'implant',
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    subtitle: '(RCT)',
    image: '/dental-assets/treatment-rct.png',
    desc: 'Save your natural tooth and relieve pain with advanced RCT.',
    iconType: 'rct',
  },
  {
    id: 'clear-aligners',
    title: 'Clear Aligners',
    subtitle: '',
    image: '/dental-assets/clear-aligner-3d.png',
    desc: 'A removable, comfortable and virtually invisible way to straighten your teeth.',
    iconType: 'aligner',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    subtitle: '',
    image: '/dental-assets/treatment-whitening.png',
    desc: 'Brighten your smile safely and effectively with professional teeth whitening.',
    iconType: 'whitening',
  },
  {
    id: 'dental-veneers',
    title: 'Dental Veneers',
    subtitle: '',
    image: '/dental-assets/treatment-veneers.png',
    desc: 'Enhance the shape, color and overall appearance of your teeth.',
    iconType: 'veneer',
  },
];

function TreatmentSvgIcon({ type }) {
  switch (type) {
    case 'braces':
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4C4.8 4 3 5.8 3 8c0 2.5 1.1 4.1 1.9 6.3.6 1.7.8 4.7 2.2 5.2 1.2.4 2-1.2 2.7-3.2.5-1.4 1-2.3 1.7-2.3s1.2.9 1.7 2.3c.7 2 1.5 3.6 2.7 3.2 1.4-.5 1.6-3.5 2.2-5.2.8-2.2 1.9-3.8 1.9-6.3 0-2.2-1.8-4-4-4-1.7 0-3 .8-4.5.8S8.7 4 7 4z" />
          <line x1="4" y1="9.5" x2="20" y2="9.5" />
          <rect x="7" y="8" width="3" height="3" rx="0.5" />
          <rect x="14" y="8" width="3" height="3" rx="0.5" />
        </svg>
      );
    case 'implant':
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4h10c1.1 0 2 .9 2 2 0 2.2-1.2 4.5-2.5 4.5h-9C6.2 10.5 5 8.2 5 6c0-1.1.9-2 2-2z" />
          <path d="M9.5 10.5v9.5l2.5 1.5 2.5-1.5v-9.5" />
          <line x1="9.5" y1="13.5" x2="14.5" y2="13.5" />
          <line x1="9.5" y1="16.5" x2="14.5" y2="16.5" />
        </svg>
      );
    case 'rct':
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 3.5C4.8 3.5 3 5.5 3 8c0 2.7 1.2 4.4 2 6.8.6 1.8.8 4.8 2.4 5.2 1.2.4 2-1.2 2.6-3.2.5-1.5 1.1-2.4 2-2.4s1.5.9 2 2.4c.6 2 1.4 3.6 2.6 3.2 1.6-.4 1.8-3.4 2.4-5.2.8-2.4 2-4.1 2-6.8 0-2.5-1.8-4.5-4-4.5-1.8 0-3.2.9-5 .9s-3.2-.9-5-.9z" />
          <path d="M12 7v7" />
          <path d="M10 14l-1.5 4" />
          <path d="M14 14l1.5 4" />
        </svg>
      );
    case 'aligner':
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 13c0-4.5 3.6-7.5 8-7.5s8 3 8 7.5c0 2.2-1.4 4-3.5 4-1.5 0-2.3-1.2-4.5-1.2S9 17 7.5 17C5.4 17 4 15.2 4 13z" />
          <line x1="8" y1="10" x2="8" y2="14.5" />
          <line x1="12" y1="8.5" x2="12" y2="14" />
          <line x1="16" y1="10" x2="16" y2="14.5" />
        </svg>
      );
    case 'whitening':
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4C4.8 4 3 5.8 3 8.2c0 2.5 1.1 4 1.9 6.2.6 1.7.8 4.6 2.2 5 1.2.4 2-1.2 2.6-3.1.5-1.4 1.1-2.3 1.8-2.3s1.3.9 1.8 2.3c.6 1.9 1.4 3.5 2.6 3.1 1.4-.4 1.6-3.3 2.2-5 .8-2.2 1.9-3.7 1.9-6.2C20 5.8 18.2 4 16 4c-1.7 0-3 .8-4.5.8S8.7 4 7 4z" />
          <path d="M19 3v4M17 5h4" />
          <path d="M20.5 13v3M19 14.5h3" />
        </svg>
      );
    default:
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 3.5C4.8 3.5 3 5.5 3 8c0 2.7 1.2 4.4 2 6.8.6 1.8.8 4.8 2.4 5.2 1.2.4 2-1.2 2.6-3.2.5-1.5 1.1-2.4 2-2.4s1.5.9 2 2.4c.6 2 1.4 3.6 2.6 3.2 1.6-.4 1.8-3.4 2.4-5.2.8-2.4 2-4.1 2-6.8 0-2.5-1.8-4.5-4-4.5-1.8 0-3.2.9-5 .9s-3.2-.9-5-.9z" />
          <path d="M8.5 7.5c1.5.7 5.5.7 7 0" />
        </svg>
      );
  }
}

function TreatmentCard({ item, onSelect }) {
  return (
    <article
      className="ts-card"
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
    >
      <div className="ts-card-img-wrap">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="ts-card-img"
        />
        <svg
          className="ts-card-wave"
          viewBox="0 0 240 28"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,16 C65,0 145,28 240,8 L240,28 L0,28 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="ts-card-body">
        <div className="ts-card-icon-badge" aria-hidden="true">
          <TreatmentSvgIcon type={item.iconType} />
        </div>

        <div className="ts-card-head">
          <h3 className="ts-card-title">{item.title}</h3>
          {item.subtitle && <span className="ts-card-sub">{item.subtitle}</span>}
        </div>

        <span className="ts-card-red-line" aria-hidden="true" />
        <p className="ts-card-desc">{item.desc}</p>
      </div>

      <span className="ts-card-arrow-btn" aria-hidden="true">
        <ArrowRight size={14} strokeWidth={2.6} />
      </span>
    </article>
  );
}

/**
 * Six-card single-row Treatments section placed directly below the Hero.
 */
export default function TreatmentsSection({ onSelectTreatment, onViewAll }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.ts-header-anim', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.ts-card', {
        y: 30,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ts-grid',
          start: 'top 86%',
          once: true,
        },
      });

      // Continuous movable floating & orbital motion for top-left 3D tooth
      gsap.to('.ts-floating-tooth-img', {
        y: -12,
        rotation: 2.5,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.ts-tooth-orbit', {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardSelect = (card) => {
    const matched = HOME_TREATMENTS.find((t) => t.id === card.id);
    if (matched) {
      onSelectTreatment(matched);
    } else {
      onSelectTreatment({
        id: card.id,
        title: card.title,
        subtitle: card.subtitle,
        image: card.image,
        shortDesc: card.desc,
        fullDesc: card.desc,
      });
    }
  };

  return (
    <section ref={sectionRef} id="treatments" className="ts-section">
      {/* Subtle Background Clinic Interior & Soft Blue Glow */}
      <div className="ts-bg-clinic" aria-hidden="true" />
      <div className="ts-bg-glow" aria-hidden="true" />

      {/* Top-Left Animated Floating 3D Tooth */}
      <div className="ts-floating-tooth-wrap" aria-hidden="true">
        <div className="ts-tooth-orbit" />
        <img
          src="/dental-assets/tooth-cyan-glow-3d.png"
          alt=""
          className="ts-floating-tooth-img"
        />
      </div>

      {/* Sweeping Red-White-Blue Bottom Corner Waves */}
      <div className="ts-wave-left" aria-hidden="true">
        <svg viewBox="0 0 280 90" preserveAspectRatio="none">
          <path d="M0,12 C90,34 180,62 280,90 L0,90 Z" fill="#D92525" />
          <path d="M0,34 C80,52 155,72 230,90 L0,90 Z" fill="#FFFFFF" opacity="0.9" />
          <path d="M0,54 C70,66 130,78 185,90 L0,90 Z" fill="#0878D1" />
        </svg>
      </div>
      <div className="ts-wave-right" aria-hidden="true">
        <svg viewBox="0 0 340 105" preserveAspectRatio="none">
          <path d="M340,8 C235,38 140,72 15,105 L340,105 Z" fill="#D92525" />
          <path d="M340,34 C245,58 160,82 65,105 L340,105 Z" fill="#FFFFFF" opacity="0.9" />
          <path d="M340,58 C255,76 180,90 110,105 L340,105 Z" fill="#0878D1" />
        </svg>
      </div>

      <div className="ts-container">
        {/* Centered Header */}
        <div className="ts-header">
          <div className="ts-eyebrow-row ts-header-anim">
            <span className="ts-red-line" aria-hidden="true" />
            <span className="ts-pill-badge">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 3.5C4.8 3.5 3 5.5 3 8c0 2.7 1.2 4.4 2 6.8.6 1.8.8 4.8 2.4 5.2 1.2.4 2-1.2 2.6-3.2.5-1.5 1.1-2.4 2-2.4s1.5.9 2 2.4c.6 2 1.4 3.6 2.6 3.2 1.6-.4 1.8-3.4 2.4-5.2.8-2.4 2-4.1 2-6.8 0-2.5-1.8-4.5-4-4.5-1.8 0-3.2.9-5 .9s-3.2-.9-5-.9z" />
              </svg>
              <span>OUR SERVICES</span>
            </span>
            <span className="ts-red-line is-right" aria-hidden="true" />
          </div>

          <h2 className="ts-title ts-header-anim">
            Treatments <span>We Offer</span>
          </h2>

          <p className="ts-subtitle ts-header-anim">
            Comprehensive dental solutions with advanced technology for a healthy and beautiful smile.
          </p>
        </div>

        {/* 6 Cards in One Horizontal Row */}
        <div className="ts-grid">
          {SIX_TREATMENTS.map((item) => (
            <TreatmentCard
              key={item.id}
              item={item}
              onSelect={handleCardSelect}
            />
          ))}
        </div>

        {/* Centered CTA Button */}
        <div className="ts-cta-wrap">
          <button type="button" className="ts-view-all-btn" onClick={onViewAll}>
            <span>View All Treatments</span>
            <ArrowRight size={17} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
