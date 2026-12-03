import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_DATA } from '../data/clinicData';
import DoctorInfo from './DoctorInfo';
import DoctorSignature from './DoctorSignature';
import './DoctorProfileSection.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-width Doctor Profile section placed below the Treatments section,
 * featuring Dr. Preeti Kadu's untouched portrait on the left, credentials
 * in the center, glowing 3D tooth on the right, and layered Red-White-Blue waves.
 */
export default function DoctorProfileSection({ onReadMore }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.dp-portrait-anim', {
        scale: 0.88,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.dp-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.dp-cred-anim', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.dp-credentials-row',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.dp-tooth-anim', {
        y: 26,
        scale: 0.9,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      // Continuous subtle floating on right-side 3D tooth
      gsap.to('.dp-3d-tooth-img', {
        y: -10,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="doctor" className="dp-section">
      {/* Right-Side Blurred Dental Clinic Interior Background */}
      <div className="dp-bg-clinic" aria-hidden="true" />
      <div className="dp-bg-overlay" aria-hidden="true" />

      <div className="dp-container">
        <div className="dp-grid">
          {/* LEFT: Circular Dr. Preeti Kadu Portrait + Signature */}
          <div className="dp-left-col dp-portrait-anim">
            <div className="dp-circle-outer">
              <div className="dp-circle-inner">
                <img
                  src={HERO_DATA.doctorImage}
                  alt="Dr. Preeti Kadu - Founder and Chief Dentist"
                  loading="lazy"
                  className="dp-circle-img"
                />
              </div>
            </div>
            <DoctorSignature />
          </div>

          {/* CENTER: Meet Our Doctor, Name, Badge, Bio, 3 Credentials, Read More */}
          <DoctorInfo onReadMore={onReadMore} />

          {/* RIGHT: Glowing 3D Dental Tooth Visual */}
          <div className="dp-right-col dp-tooth-anim">
            <div className="dp-tooth-glow" aria-hidden="true" />
            <img
              src="/dental-assets/services-tooth-orbit.jpg"
              alt="3D Glowing Dental Tooth Visualization"
              loading="lazy"
              className="dp-3d-tooth-img"
            />
          </div>
        </div>
      </div>

      {/* Flowing Layered Red-White-Blue Bottom SVG Waves */}
      <div className="dp-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
          <path
            d="M0,18 C160,65 340,95 620,86 C940,76 1220,38 1440,8 L1440,110 L0,110 Z"
            fill="#D92525"
          />
          <path
            d="M0,36 C190,80 390,102 680,92 C980,82 1240,52 1440,26 L1440,110 L0,110 Z"
            fill="#FFFFFF"
            opacity="0.94"
          />
          <path
            d="M0,52 C240,90 460,104 760,84 C1040,66 1260,64 1440,42 L1440,110 L0,110 Z"
            fill="url(#dpBlueWave)"
          />
          <defs>
            <linearGradient id="dpBlueWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#061B3B" />
              <stop offset="45%" stopColor="#0878D1" />
              <stop offset="100%" stopColor="#073B78" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
