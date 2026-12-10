import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './styles/dental.css';

import TopContactBar from './components/TopContactBar';
import MainNavbar from './components/MainNavbar';
import HeroSection from './components/HeroSection';
import TreatmentsSection from './components/TreatmentsSection';
import DoctorProfileSection from './components/DoctorProfileSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import Modals from './components/Modals';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import PageView from './components/PageView';

export default function App() {
  const rootRef = useRef(null);
  const [activeTab, setActiveTab] = useState('hero');
  const [modalState, setModalState] = useState(null);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-contact-anim', { y: -18, opacity: 0, duration: 0.45 })
        .from('.hero-nav-anim', { y: -14, opacity: 0, duration: 0.45 }, '-=0.25')
        .from('.hero-eyebrow', { y: 16, opacity: 0, duration: 0.45 }, '-=0.2')
        .from('.hero-title-line', { y: 26, opacity: 0, duration: 0.55, stagger: 0.1 }, '-=0.25')
        .from('.hero-sub-anim', { y: 18, opacity: 0, duration: 0.45 }, '-=0.28')
        .from('.hero-feature-item', { y: 16, opacity: 0, duration: 0.4, stagger: 0.08 }, '-=0.24')
        .from('.hero-cta-anim', { y: 16, opacity: 0, duration: 0.45 }, '-=0.22')
        .from('.hero-tooth-anim', { scale: 0.88, opacity: 0, duration: 0.65 }, '-=0.55')
        .from('.hero-portrait-anim', { scale: 0.9, opacity: 0, duration: 0.65 }, '-=0.55')
        .from('.hero-card-anim', { x: 24, opacity: 0, duration: 0.5 }, '-=0.35')
        .from('.hero-stats-anim', { y: 26, opacity: 0, duration: 0.55 }, '-=0.3');

      // Continuous subtle animations
      gsap.to('.hero-3d-tooth-img', {
        y: -10,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.orbit-blue', {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.orbit-red', {
        rotation: -360,
        duration: 30,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.hero-glow-circle', {
        scale: 1.022,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-bg-photo', {
        scale: 1.06,
        xPercent: -1.2,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.streak-1', {
        x: 60,
        opacity: 0.55,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.streak-2', {
        x: -50,
        opacity: 0.45,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToTreatments = () => {
    const target = document.getElementById('treatments');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTab = (item) => {
    setActiveTab(item.id);
    if (item.id === 'hero') {
      navigate('/');
    } else if (item.id === 'about' || item.id === 'doctor') {
      navigate('/about/');
    } else if (item.id === 'doctors') {
      navigate('/doctors/');
    } else if (item.id === 'treatments') {
      navigate('/treatments/');
    } else if (item.id === 'testimonials') {
      navigate('/testimonial/');
    } else if (item.id === 'gallery') {
      navigate('/smile-gallery/');
    } else if (item.id === 'blog' || item.id === 'news' || item.id === 'events' || item.id === 'contact') {
      navigate(`/${item.id}/`);
    }
  };

  return (
    <div ref={rootRef} className="dental-page">
      <header className="site-header">
        <TopContactBar />
        <MainNavbar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onOpenTreatments={() => setModalState({ type: 'all-treatments' })}
          onBookAppointment={() => setModalState({ type: 'appointment' })}
        />
      </header>

      <main>
        {currentPath === '/' || currentPath === '/home/' ? (
          <>
            <HeroSection
              onBookAppointment={() => setModalState({ type: 'appointment' })}
              onViewTreatments={scrollToTreatments}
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
          </>
        ) : (
          <PageView
            slug={currentPath}
            onNavigate={navigate}
            onBookAppointment={() => setModalState({ type: 'appointment' })}
          />
        )}
      </main>

      <Footer />

      <WhatsAppFloatingButton />

      <Modals
        modalState={modalState}
        onClose={() => setModalState(null)}
        onBookAppointment={() => setModalState({ type: 'appointment' })}
      />
    </div>
  );
}
