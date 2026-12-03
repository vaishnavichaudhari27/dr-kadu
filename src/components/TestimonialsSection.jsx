import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, User } from 'lucide-react';
import { PATIENT_TESTIMONIALS } from '../data/clinicData';
import './TestimonialsSection.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Centered Ice-Blue & White Testimonials section featuring verified patient
 * reviews from punedentalcare.com, large white glass card, red quote accent,
 * slider controls, and layered Red-White-Blue bottom waves.
 */
export default function TestimonialsSection() {
  const sectionRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = PATIENT_TESTIMONIALS.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.tm-header-anim', {
        y: 22,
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

      gsap.from('.tm-card-anim', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tm-slider-wrap',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);
  const activeReview = PATIENT_TESTIMONIALS[index];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="tm-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Softly Blended Clinic Interior Texture & Subtle Abstract Quote Marks */}
      <div className="tm-bg-blend" aria-hidden="true" />
      <div className="tm-bg-radial" aria-hidden="true" />
      <span className="tm-bg-quote-left" aria-hidden="true">“</span>
      <span className="tm-bg-quote-right" aria-hidden="true">”</span>

      <div className="tm-container">
        {/* Centered Header */}
        <div className="tm-header">
          <div className="tm-eyebrow-row tm-header-anim">
            <span className="tm-red-line" aria-hidden="true" />
            <span className="tm-pill-badge">TESTIMONIALS</span>
            <span className="tm-red-line is-right" aria-hidden="true" />
          </div>

          <h2 className="tm-title tm-header-anim">
            What Patients Say{' '}
            <span className="tm-title-red">
              About Us
              <svg viewBox="0 0 210 16" fill="none" className="tm-title-curve" aria-hidden="true">
                <path
                  d="M4 12C62 3 148 3 206 10"
                  stroke="#D92525"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Centered Slider: Left Arrow + White Glass Card + Right Arrow */}
        <div className="tm-slider-wrap tm-card-anim">
          <button
            type="button"
            className="tm-arrow-btn"
            onClick={prev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={21} strokeWidth={2.4} />
          </button>

          <div className="tm-glass-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
                className="tm-card-inner"
              >
                <div className="tm-quote-col" aria-hidden="true">
                  <span className="tm-quote-mark">“</span>
                  <span className="tm-quote-divider" />
                </div>

                <div className="tm-content-col">
                  <p className="tm-quote-text">{activeReview.quote}</p>

                  <div className="tm-author-row">
                    <span className="tm-avatar" aria-hidden="true">
                      <User size={16} strokeWidth={2.2} />
                    </span>
                    <span className="tm-author-name">{activeReview.name}</span>
                    <span
                      className="tm-stars"
                      aria-label={`${activeReview.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeReview.rating }).map((_, idx) => (
                        <Star key={idx} size={15} fill="#F5B400" stroke="#F5B400" />
                      ))}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="tm-arrow-btn"
            onClick={next}
            aria-label="Next testimonial"
          >
            <ChevronRight size={21} strokeWidth={2.4} />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="tm-dots" role="tablist" aria-label="Select testimonial">
          {PATIENT_TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === index}
              aria-label={`View review by ${item.name}`}
              className={`tm-dot ${idx === index ? 'is-active' : ''}`}
              onClick={() => setIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Bottom Layered Red-White-Blue Waves */}
      <div className="tm-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
          <path
            d="M0,18 C320,76 740,86 1140,32 C1290,12 1380,22 1440,34 L1440,96 L0,96 Z"
            fill="#D92525"
          />
          <path
            d="M0,36 C340,88 760,92 1160,46 C1300,30 1385,38 1440,50 L1440,96 L0,96 Z"
            fill="#FFFFFF"
            opacity="0.94"
          />
          <path
            d="M0,56 C360,96 780,96 1180,62 C1310,50 1390,56 1440,66 L1440,96 L0,96 Z"
            fill="url(#tmBlueWave)"
          />
          <defs>
            <linearGradient id="tmBlueWave" x1="0%" y1="0%" x2="100%" y2="0%">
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
