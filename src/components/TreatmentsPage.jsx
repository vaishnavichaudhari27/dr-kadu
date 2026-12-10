import React from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  Gem,
  Heart,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Users,
  Zap,
} from 'lucide-react';
import './TreatmentsPage.css';

const TREATMENTS_LIST = [
  { slug: 'invisalign-treatment', title: 'Invisalign Treatment', image: '/dental-assets/clear-aligner-3d.png', icon: Smile },
  { slug: 'oral-surgery', title: 'Oral Surgery', image: '/dental-assets/treatment-wisdom.png', icon: Stethoscope },
  { slug: 'tooth-jewellery', title: 'Tooth Jewellery', image: '/dental-assets/tooth-cyan-glow-3d.png', icon: Gem },
  { slug: 'child-dental-treatment', title: 'Child Dental Treatment', image: '/dental-assets/dental-mirror-closeup.png', icon: Smile },
  { slug: 'gum-treatment', title: 'Gum Treatment', image: '/dental-assets/treatment-dentures.png', icon: Heart },
  { slug: 'root-canal-treatment', title: 'Root Canal Treatment', image: '/dental-assets/treatment-rct.png', icon: ShieldCheck },
  { slug: 'crown-bridges-dentures', title: 'Crown, Bridges & Dentures', image: '/dental-assets/treatment-crowns.png', icon: Award },
  { slug: 'teeth-whitening', title: 'Teeth Whitening', image: '/dental-assets/treatment-whitening.png', icon: Sparkles },
  { slug: 'cosmetic-dentistry', title: 'Cosmetic Dentistry', image: '/dental-assets/treatment-cosmetic.png', icon: Sparkles },
  { slug: 'dental-implant', title: 'Dental Implant', image: '/dental-assets/treatment-implants.png', icon: Stethoscope },
  { slug: 'smile-designing', title: 'Smile Designing', image: '/dental-assets/treatment-veneers.png', icon: Smile },
  { slug: 'orthodontic-braces-treatment', title: 'Orthodontic (Braces) Treatment', image: '/dental-assets/treatment-orthodontic.png', icon: Award },
  { slug: 'laser-dentistry', title: 'Laser Dentistry', image: '/dental-assets/treatment-laser.png', icon: Zap },
];

export default function TreatmentsPage({ onNavigate, onBookAppointment }) {
  return (
    <div className="tp-page">
      {/* Hero Section */}
      <section className="tp-hero">
        <div className="tp-container">
          <div className="tp-hero-grid">
            <div>
              <div className="tp-breadcrumb">
                <button type="button" onClick={() => onNavigate('/')}>Home</button>
                <span>›</span>
                <span>Treatments</span>
              </div>
              <span className="tp-eyebrow">DR. KADU DENTAL CLINIC</span>
              <h1 className="tp-title">Our Treatments</h1>
              <p className="tp-subtitle">
                Comprehensive dental solutions for a healthy, confident and beautiful smile.
              </p>

              <div className="tp-highlights">
                <div className="tp-highlight-item">
                  <Stethoscope size={24} color="#d92332" />
                  <span>Advanced Technology</span>
                </div>
                <div className="tp-highlight-item">
                  <Users size={24} color="#d92332" />
                  <span>Experienced Dental Team</span>
                </div>
                <div className="tp-highlight-item">
                  <ShieldCheck size={24} color="#d92332" />
                  <span>Safe &amp; Painless Procedures</span>
                </div>
                <div className="tp-highlight-item">
                  <Heart size={24} color="#d92332" />
                  <span>Personalized Dental Care</span>
                </div>
              </div>
            </div>

            <div className="tp-hero-visual">
              <img
                src="/dental-assets/services-tooth-orbit.jpg"
                alt="Advanced Dental Treatments at Dr. Kadu's Clinic"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Treatment Cards Grid + CTA Card */}
      <section className="tp-grid-section">
        <div className="tp-container">
          <div className="tp-grid">
            {TREATMENTS_LIST.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.slug}
                  className="tp-card"
                  onClick={() => onNavigate(`/${item.slug}/`)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="tp-card-img"
                    loading="lazy"
                  />
                  <div className="tp-card-body">
                    <span className="tp-card-icon">
                      <Icon size={20} color="#173477" />
                    </span>
                    <div>
                      <h2 className="tp-card-title">{item.title}</h2>
                      <span className="tp-learn-more">
                        Learn More <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Bottom-Right CTA Card spanning 3 columns */}
            <div className="tp-cta-card">
              <div className="tp-cta-left">
                <ShieldCheck size={48} color="#2878d8" style={{ flexShrink: 0 }} />
                <div>
                  <h2 className="tp-cta-title">Not Sure Which Treatment is Right for You?</h2>
                  <p className="tp-cta-sub">
                    Get a personalized consultation with our dental experts.
                  </p>
                  <button type="button" className="tp-btn-red" onClick={onBookAppointment}>
                    <Calendar size={16} /> Book Appointment <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
