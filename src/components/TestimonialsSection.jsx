import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, User } from 'lucide-react';
import { PATIENT_TESTIMONIALS } from '../data/clinicData';

/**
 * Dark navy cinematic testimonial carousel showcasing genuine patient reviews
 * from punedentalcare.com alongside a floating 3D glowing orthodontic tooth.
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
      <img
        src="/dental-assets/blue-wave-bg.png"
        alt=""
        className="testimonials-wave-bg"
        aria-hidden="true"
      />

      <div className="dental-container">
        <div className="testimonials-grid">
          {/* Left: Carousel */}
          <div className="reveal-up">
            <div className="testimonial-eyebrow">TESTIMONIALS</div>
            <h2 className="testimonial-heading">
              What Patients Say <span>About Us</span>
            </h2>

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
                            <Star key={idx} size={15} fill="#D6AD62" stroke="#D6AD62" />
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

          {/* Right: Levitating 3D Glowing Tooth with Braces */}
          <div className="testimonial-3d-col reveal-up">
            <div className="tooth-3d-glow-halo" aria-hidden="true" />
            <motion.img
              src="/dental-assets/tooth-braces-3d.png"
              alt="3D Orthodontic Braces Visualization"
              className="tooth-3d-img float-3d-tooth"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
