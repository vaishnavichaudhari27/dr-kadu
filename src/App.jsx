import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles/dental.css';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TreatmentsSection from './components/TreatmentsSection';
import DoctorProfileSection from './components/DoctorProfileSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import Modals from './components/Modals';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import { HOME_TREATMENTS } from './data/clinicData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [modalState, setModalState] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.to('.hero-orb-1', {
        y: 24,
        x: -16,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-orb-2', {
        y: -22,
        x: 18,
        duration: 7.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-parallax', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.stagger-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSelectNav = (item) => {
    setActiveSection(item.id);
    const targetId = item.href.replace('#', '');
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={rootRef} className="dental-page">
      <Header
        activeSection={activeSection}
        onSelectNav={handleSelectNav}
        onOpenTreatments={() => setModalState({ type: 'all-treatments' })}
      />

      <main>
        <HeroSection
          onBookAppointment={() => setModalState({ type: 'appointment' })}
          onSelectQuickService={(id) => {
            const found = HOME_TREATMENTS.find((t) => t.id === id);
            if (found) {
              setModalState({ type: 'treatment', treatment: found });
            } else {
              setModalState({ type: 'all-treatments' });
            }
          }}
        />

        <TreatmentsSection
          onSelectTreatment={(treatment) =>
            setModalState({ type: 'treatment', treatment })
          }
          onViewAll={() => setModalState({ type: 'all-treatments' })}
        />

        <DoctorProfileSection
          onReadMore={() => setModalState({ type: 'doctor' })}
        />

        <TestimonialsSection />
      </main>

      <Footer onSelectNav={handleSelectNav} />

      <WhatsAppFloatingButton />

      <Modals
        modalState={modalState}
        onClose={() => setModalState(null)}
        onBookAppointment={() => setModalState({ type: 'appointment' })}
      />
    </div>
  );
}
