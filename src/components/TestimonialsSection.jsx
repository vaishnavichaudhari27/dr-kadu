import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, User } from 'lucide-react';
import { PATIENT_TESTIMONIALS } from '../data/clinicData';

/**
 * Light ice-blue & white testimonial carousel matching the reference layout,
 * featuring verified patient reviews from punedentalcare.com, a glowing
 * 3D orthodontic tooth visual, and a curved Red-Royal Blue wave transition.
 */
export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = PATIENT_TESTIMONIALS.length;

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
      id="testimonials"
      className="testimonials-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="dental-container">
        <div className="reveal-up testimonial-header-block">
          <div className="testimonial-eyebrow">TESTIMONIALS</div>
          <h2 className="testimonial-heading">
            What Patients Say{' '}
            <span className="testimonial-heading-red">
              About Us
              <svg
                viewBox="0 0 210 16"
                fill="none"
                className="testimonial-heading-curve"
                aria-hidden="true"
              >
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

        <div className="testimonials-grid">
          {/* Left: Carousel */}
          <div className="reveal-up">
            <div className="testimonial-carousel-row">
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={prev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="testimonial-glass-card">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReview.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.32 }}
                    className="testimonial-card-inner"
                  >
                    <span className="testimonial-quote-mark" aria-hidden="true">
                      “
                    </span>
                    <div className="testimonial-quote-body">
                      <p className="testimonial-quote-text">{activeReview.quote}</p>
                      <div className="testimonial-author-row">
                        <span className="testimonial-avatar" aria-hidden="true">
                          <User size={16} />
                        </span>
                        <span className="testimonial-author-name">
                          {activeReview.name}
                        </span>
                        <span
                          className="testimonial-stars"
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
                className="carousel-arrow-btn"
                onClick={next}
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="testimonial-dots" role="tablist" aria-label="Select testimonial">
              {PATIENT_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`View review by ${item.name}`}
                  className={`testimonial-dot ${idx === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(idx)}
                />
              ))}
            </div>
          </div>

          {/* Right: Rounded Royal Blue Card with 3D Orthodontic Tooth */}
          <div className="testimonial-3d-col reveal-up">
            <div className="tooth-3d-card-frame">
              <div className="tooth-3d-glow-halo" aria-hidden="true" />
              <motion.img
                src="/dental-assets/tooth-braces-3d.png"
                alt="3D Orthodontic Braces Visualization"
                className="tooth-3d-img float-3d-tooth"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Curved Red-to-Royal-Blue-to-Navy Wave Divider into Footer */}
      <div className="testimonials-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,25 C340,95 720,105 1120,42 C1280,18 1380,28 1440,42 L1440,120 L0,120 Z"
            fill="#D92525"
          />
          <path
            d="M0,45 C360,110 740,115 1140,58 C1290,36 1385,46 1440,58 L1440,120 L0,120 Z"
            fill="#0878D1"
          />
          <path
            d="M0,68 C380,118 780,118 1180,74 C1310,60 1390,66 1440,76 L1440,120 L0,120 Z"
            fill="#073B78"
          />
        </svg>
      </div>
    </section>
  );
}
