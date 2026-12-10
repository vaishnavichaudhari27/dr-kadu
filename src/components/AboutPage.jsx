import React from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  GraduationCap,
  Heart,
  Monitor,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  Users,
} from 'lucide-react';
import { MIGRATED_PAGES } from '../data/migratedPages';
import { HERO_DATA } from '../data/clinicData';
import './AboutPage.css';

const VISITING_DOCTORS = [
  'Dr. Sachin Katwe',
  'Dr. Nitin Jaggi',
  'Dr. Purnale',
  'Dr. Vinod Kamli',
  'Dr. Mategaonkar',
  'Dr. Pratik Kotadia',
  'Dr. Bagricha',
  'Dr. Neetu Philip',
];

const CLINIC_FEATURES = [
  { title: 'Comfortable and Soothing Environment', icon: Heart, color: '#d92332' },
  { title: 'Relax and Friendly Surroundings', icon: Sparkles, color: '#2878d8' },
  { title: 'Technically Advanced Instruments', icon: Monitor, color: '#173477' },
  { title: 'Highly Experienced Specialist Doctors', icon: Users, color: '#d92332' },
  { title: 'Modern Treatment Techniques', icon: Stethoscope, color: '#2878d8' },
  { title: 'Specialization in Cosmetic & Braces Treatment', icon: Award, color: '#d92332' },
  { title: 'Comprehensive Dental Treatments', icon: ShieldCheck, color: '#173477' },
];

export default function AboutPage({ onNavigate, onBookAppointment }) {
  const aboutData = MIGRATED_PAGES.find((p) => p.slug === 'about');
  const awardImages = aboutData?.images?.length ? aboutData.images : [];

  return (
    <div className="about-page">
      {/* 1. ABOUT PAGE HERO */}
      <section className="about-hero">
        <div className="about-container">
          <div className="about-hero-grid">
            <div>
              <div className="about-breadcrumb">
                <button type="button" onClick={() => onNavigate('/')}>Home</button>
                <span>›</span>
                <span>About Us</span>
              </div>
              <h1 className="about-hero-title">
                About Our <span className="about-red">Clinic</span>
              </h1>
              <p className="about-hero-desc">
                {aboutData?.paragraphs?.[0] ||
                  "Dr. Kadu's Orthodontic and Dental Clinic in Viman Nagar, Pune is dedicated to providing personalized, safe, and advanced dental care for the whole family."}
              </p>
              <div className="about-highlights">
                <div className="about-highlight-item">
                  <span className="about-highlight-icon">
                    <Monitor size={18} color="#173477" />
                  </span>
                  <span>Advanced Technology</span>
                </div>
                <div className="about-highlight-item">
                  <span className="about-highlight-icon">
                    <Users size={18} color="#d92332" />
                  </span>
                  <span>Expert Dental Team</span>
                </div>
                <div className="about-highlight-item">
                  <span className="about-highlight-icon">
                    <Heart size={18} color="#d92332" />
                  </span>
                  <span>Patient-Centric Care</span>
                </div>
              </div>
            </div>

            <div className="about-hero-img-wrap">
              <img
                src="/dental-assets/hero-clinic-interior.png"
                alt="Dr. Kadu's Dental & Orthodontic Clinic Interior"
                className="about-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEET DR. PREETI KADU & OUR CLINIC */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-doctor-clinic-grid">
            <div className="about-doctor-card">
              <img
                src={HERO_DATA.doctorImage}
                alt="Dr. Preeti Kadu"
                className="about-doctor-photo"
              />
              <div>
                <h2 className="about-section-heading">
                  Meet <span className="about-red">Dr. Preeti Kadu</span>
                </h2>
                <p className="about-doctor-role">Founder &amp; Chief Dentist</p>
                <p className="about-body-text">
                  Dr. Preeti Kadu is the founder and chief dentist of Dr. Kadu&apos;s Orthodontic &amp; Dental Clinic, with more than 16 years of dental practice experience in Viman Nagar, Pune.
                </p>
                <ul className="about-cred-list">
                  <li>
                    <GraduationCap size={18} color="#d92332" />
                    <span>Orthodontic Specialization (MDS)</span>
                  </li>
                  <li>
                    <Award size={18} color="#d92332" />
                    <span>Certified Clear Path (Clear Aligner) Practitioner</span>
                  </li>
                  <li>
                    <Users size={18} color="#2878d8" />
                    <span>Member – Pune East Indian Dental Association</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="about-clinic-box">
              <h2 className="about-section-heading">Our Clinic</h2>
              <p className="about-body-text">
                {aboutData?.paragraphs?.[1] ||
                  "Dr. Kadu's Dental & Orthodontic Clinic is a dedicated dental care center in Viman Nagar, Pune, offering comprehensive, quality dental treatments for all age groups. We combine expertise, advanced technology, and a patient-friendly approach to deliver healthy, confident smiles."}
              </p>
              <button
                type="button"
                className="about-btn-red"
                onClick={() => onNavigate('/treatments/')}
              >
                Explore Our Treatments <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISITING DOCTORS */}
      <section className="about-section" style={{ paddingTop: 12 }}>
        <div className="about-container">
          <h2 className="about-section-heading">Visiting Doctors</h2>
          <p className="about-body-text" style={{ marginBottom: 8 }}>
            Supported by our dedicated team including Dr. Pratiksha Sontakke and our panel of visiting specialists:
          </p>
          <div className="about-doctors-grid">
            {VISITING_DOCTORS.map((name) => (
              <div key={name} className="about-visiting-card">
                <UserCheck size={28} color="#173477" />
                <h3 className="about-visiting-name">{name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AWARDS, ACHIEVEMENTS & RECOGNITION */}
      {awardImages.length > 0 && (
        <section className="about-section" style={{ paddingTop: 12 }}>
          <div className="about-container">
            <h2 className="about-section-heading">
              Awards, Achievements &amp; <span className="about-red">Recognition</span>
            </h2>
            <div className="about-awards-grid">
              {awardImages.map((img, idx) => (
                <div key={idx} className="about-award-card">
                  <img
                    src={img.src}
                    alt={img.alt || 'Clinic Award & Recognition'}
                    className="about-award-img"
                    loading="lazy"
                  />
                  {img.alt && <div className="about-award-caption">{img.alt}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. FEATURES OF OUR CLINIC */}
      <section className="about-section" style={{ paddingTop: 12 }}>
        <div className="about-container">
          <h2 className="about-section-heading">
            Features of <span className="about-red">Our Clinic</span>
          </h2>
          <div className="about-features-grid">
            {CLINIC_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="about-feature-card">
                  <Icon size={28} color={feat.color} />
                  <h3 className="about-feature-title">{feat.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FINAL APPOINTMENT SECTION */}
      <section className="about-section" style={{ paddingTop: 12 }}>
        <div className="about-container">
          <div className="about-cta-banner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Calendar size={34} color="#173477" />
              <div>
                <h2 style={{ margin: '0 0 4px', color: '#173477', fontSize: '1.35rem', fontWeight: 800 }}>
                  Ready to Schedule Your Dental Visit?
                </h2>
                <p style={{ margin: 0, color: '#64748b', fontSize: 15 }}>
                  Book an appointment with Dr. Preeti Kadu in Viman Nagar, Pune.
                </p>
              </div>
            </div>
            <button type="button" className="about-btn-red" onClick={onBookAppointment}>
              Book Appointment <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
