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

          {/* RIGHT: Glowing 3D Dental Tooth Visual on Pedestal */}
          <div className="dp-right-col dp-tooth-anim">
            <div className="dp-tooth-glow" aria-hidden="true" />
            <img
              src="/dental-assets/services-tooth-orbit.jpg"
              alt="3D Glowing Dental Tooth Visualization"
              loading="lazy"
              className="dp-3d-tooth-img"
            />
            <div className="dp-tooth-pedestal" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Flowing Layered Red-White-Blue Bottom SVG Waves */}
      <div className="dp-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,18 C145,58 290,96 520,104 C840,114 1180,68 1440,10 L1440,120 L0,120 Z"
            fill="#D92525"
          />
          <path
            d="M0,36 C165,72 320,104 560,108 C880,114 1200,82 1440,28 L1440,120 L0,120 Z"
            fill="#FFFFFF"
            opacity="0.95"
          />
          <path
            d="M0,42 C130,36 250,58 390,94 C620,116 920,102 1190,72 C1310,58 1385,52 1440,46 L1440,120 L0,120 Z"
            fill="url(#dpBlueWave)"
          />
          <defs>
            <linearGradient id="dpBlueWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#073B78" />
              <stop offset="45%" stopColor="#0878D1" />
              <stop offset="100%" stopColor="#061B3B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
