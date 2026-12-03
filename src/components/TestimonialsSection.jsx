import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageCircleMore, Star, User } from 'lucide-react';
import { PATIENT_TESTIMONIALS } from '../data/clinicData';
import './TestimonialsSection.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Two-column Ice-Blue & White Testimonials section matching the reference
 * screenshot: left-aligned header, white glass review card with red quote
 * accent, right-side 3D braces tooth card, and curved Red-White-Navy wave
 * flowing into the Contact Footer.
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
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tm-grid',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.to('.tm-3d-tooth-img', {
        y: -7,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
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
      {/* Upper-Right Softly Blended Clinic Interior */}
      <div className="tm-bg-blend" aria-hidden="true" />
      <div className="tm-bg-radial" aria-hidden="true" />

      <div className="tm-container">
        {/* Left-Aligned Header */}
        <div className="tm-header">
          <div className="tm-eyebrow-row tm-header-anim">
            <span className="tm-red-line" aria-hidden="true" />
            <span className="tm-pill-badge">
              <MessageCircleMore size={14} strokeWidth={2.2} />
              <span>TESTIMONIALS</span>
            </span>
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

        {/* Two-Column Content: Left Review Slider + Right 3D Tooth Card */}
        <div className="tm-grid">
          <div className="tm-left-col tm-card-anim">
            <div className="tm-slider-wrap">
              <button
                type="button"
                className="tm-arrow-btn"
                onClick={prev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} strokeWidth={2.5} />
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
                        <span className="tm-author-sep" aria-hidden="true" />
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
                <ChevronRight size={20} strokeWidth={2.5} />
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

          {/* Right Column: Seamlessly Blended 3D Tooth */}
          <div className="tm-right-col tm-card-anim">
            <div className="tm-3d-tooth-wrap">
              <div className="tm-tooth-glow" aria-hidden="true" />
              <img
                src="/dental-assets/services-tooth-orbit.jpg"
                alt="3D Orthodontic Tooth Visualization"
                loading="lazy"
                className="tm-3d-tooth-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Red-White-Navy Wave Transitioning into Footer */}
      <div className="tm-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 105" preserveAspectRatio="none">
          <path
            d="M0,18 C360,82 780,96 1440,12 L1440,105 L0,105 Z"
            fill="#D92525"
          />
          <path
            d="M0,32 C380,92 800,102 1440,28 L1440,105 L0,105 Z"
            fill="#FFFFFF"
            opacity="0.96"
          />
          <path
            d="M0,48 C400,100 820,106 1440,44 L1440,105 L0,105 Z"
            fill="#073B78"
          />
        </svg>
      </div>
    </section>
  );
}
