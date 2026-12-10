import React, { useState } from 'react';
import { ArrowRight, Calendar, Mail, MapPin, Phone, Star, X } from 'lucide-react';
import { MIGRATED_PAGES, MIGRATED_POSTS } from '../data/migratedPages';
import { CLINIC_INFO, HERO_DATA } from '../data/clinicData';
import AboutPage from './AboutPage';
import './PageView.css';

const TREATMENT_SLUGS = new Set([
  'orthodontic-braces-treatment',
  'invisalign-treatment',
  'laser-dentistry',
  'dental-implant',
  'root-canal-treatment',
  'child-dental-treatment',
  'smile-designing',
  'cosmetic-dentistry',
  'crown-bridges-dentures',
  'gum-treatment',
  'oral-surgery',
  'teeth-whitening',
  'tooth-jewellery',
]);

const TREATMENT_IMAGES = {
  'orthodontic-braces-treatment': '/dental-assets/treatment-orthodontic.png',
  'invisalign-treatment': '/dental-assets/clear-aligner-3d.png',
  'laser-dentistry': '/dental-assets/treatment-laser.png',
  'dental-implant': '/dental-assets/treatment-implants.png',
  'root-canal-treatment': '/dental-assets/treatment-rct.png',
  'child-dental-treatment': '/dental-assets/dental-mirror-closeup.png',
  'smile-designing': '/dental-assets/treatment-veneers.png',
  'cosmetic-dentistry': '/dental-assets/treatment-cosmetic.png',
  'crown-bridges-dentures': '/dental-assets/treatment-crowns.png',
  'gum-treatment': '/dental-assets/treatment-dentures.png',
  'oral-surgery': '/dental-assets/treatment-wisdom.png',
  'teeth-whitening': '/dental-assets/treatment-whitening.png',
  'tooth-jewellery': '/dental-assets/tooth-cyan-glow-3d.png',
};

export default function PageView({ slug, onNavigate, onBookAppointment }) {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', treatment: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', msg: '' });

  const page =
    MIGRATED_PAGES.find((p) => p.slug === cleanSlug) ||
    MIGRATED_POSTS.find((p) => p.slug === cleanSlug);

  if (cleanSlug === 'about') {
    return <AboutPage onNavigate={onNavigate} onBookAppointment={onBookAppointment} />;
  }

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormStatus({ type: 'error', msg: 'Please enter your name and phone number.' });
      return;
    }
    const text = `Hello Dr. Kadu's Clinic, I would like to book an appointment.%0AName: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0AEmail: ${encodeURIComponent(formData.email)}%0ATreatment: ${encodeURIComponent(formData.treatment)}%0AMessage: ${encodeURIComponent(formData.message)}`;
    window.open(`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
    setFormStatus({ type: 'success', msg: 'Redirecting to WhatsApp to confirm your appointment enquiry.' });
  };

  if (cleanSlug === 'doctors') {
    return (
      <div className="pv-wrapper">
        <div className="pv-hero">
          <div className="pv-container">
            <div className="pv-breadcrumb">
              <button type="button" onClick={() => onNavigate('/')}>Home</button>
              <span>/</span>
              <span>Our Doctors</span>
            </div>
            <span className="pv-eyebrow">EXPERT DENTAL TEAM</span>
            <h1 className="pv-title">Meet Our Doctors &amp; Specialists</h1>
            <p className="pv-subtitle">
              Experienced, compassionate dental care led by Dr. Preeti Kadu in Viman Nagar, Pune.
            </p>
          </div>
        </div>

        <section className="pv-section">
          <div className="pv-container">
            <div className="pv-grid-2">
              <div className="pv-card">
                <img
                  src={HERO_DATA.doctorImage}
                  alt={HERO_DATA.doctorName}
                  className="pv-card-img"
                  style={{ height: 320, objectPosition: 'top' }}
                />
                <div className="pv-card-body">
                  <span className="pv-eyebrow">{HERO_DATA.doctorBadge}</span>
                  <h2 className="pv-card-title">{HERO_DATA.doctorName}</h2>
                  <p className="pv-card-text">
                    {HERO_DATA.doctorTitle} — Leading Dr. Kadu&apos;s Dental &amp; Orthodontic Clinic in Viman Nagar, Pune, providing personalized orthodontic, cosmetic, and family dental care.
                  </p>
                  <button type="button" className="pv-link-btn" onClick={() => onNavigate('/about/')}>
                    View Full Clinic Profile <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              <div className="pv-card">
                <img
                  src="/dental-assets/doctor-clinic-interior.png"
                  alt="Dr. Kadu's Dental Clinic Specialist Panel"
                  className="pv-card-img"
                  style={{ height: 320 }}
                />
                <div className="pv-card-body">
                  <span className="pv-eyebrow">SPECIALIST PANEL</span>
                  <h2 className="pv-card-title">Visiting Dental Specialists</h2>
                  <p className="pv-card-text">
                    Our clinic collaborates with experienced MDS specialists across Orthodontics, Endodontics (Root Canal), Periodontics, Prosthodontics, Oral &amp; Maxillofacial Surgery, and Pediatric Dentistry.
                  </p>
                  <button type="button" className="pv-btn-red" onClick={onBookAppointment}>
                    <Calendar size={16} /> Book Consultation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (cleanSlug === 'contact') {
    return (
      <div className="pv-wrapper">
        <div className="pv-hero">
          <div className="pv-container">
            <div className="pv-breadcrumb">
              <button type="button" onClick={() => onNavigate('/')}>Home</button>
              <span>/</span>
              <span>Contact Us</span>
            </div>
            <span className="pv-eyebrow">GET IN TOUCH</span>
            <h1 className="pv-title">Contact Dr. Kadu&apos;s Dental &amp; Orthodontic Clinic</h1>
            <p className="pv-subtitle">
              Visit us in Viman Nagar, Pune or reach out by phone, email, or WhatsApp to schedule your dental appointment.
            </p>
          </div>
        </div>

        <section className="pv-section">
          <div className="pv-container">
            <div className="pv-grid-3" style={{ marginBottom: 40 }}>
              <div className="pv-card">
                <div className="pv-card-body">
                  <Phone size={24} color="#d92332" style={{ marginBottom: 12 }} />
                  <h2 className="pv-card-title">Call Us</h2>
                  <p className="pv-card-text">
                    <a href={CLINIC_INFO.phonePrimaryHref} style={{ color: '#173477', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                      {CLINIC_INFO.phonePrimary}
                    </a>
                    <a href={CLINIC_INFO.phoneSecondaryHref} style={{ color: '#173477', fontWeight: 600 }}>
                      {CLINIC_INFO.phoneSecondary}
                    </a>
                  </p>
                </div>
              </div>

              <div className="pv-card">
                <div className="pv-card-body">
                  <Mail size={24} color="#2878d8" style={{ marginBottom: 12 }} />
                  <h2 className="pv-card-title">Email Us</h2>
                  <p className="pv-card-text">
                    <a href={`mailto:${CLINIC_INFO.emailHeader}`} style={{ color: '#173477', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                      {CLINIC_INFO.emailHeader}
                    </a>
                    <a href={`mailto:${CLINIC_INFO.emailFooter}`} style={{ color: '#173477', fontWeight: 600 }}>
                      {CLINIC_INFO.emailFooter}
                    </a>
                  </p>
                </div>
              </div>

              <div className="pv-card">
                <div className="pv-card-body">
                  <MapPin size={24} color="#d92332" style={{ marginBottom: 12 }} />
                  <h2 className="pv-card-title">Visit Us</h2>
                  <p className="pv-card-text" style={{ marginBottom: 6 }}>
                    {CLINIC_INFO.address}
                  </p>
                  <small style={{ color: '#173477', fontWeight: 600 }}>{CLINIC_INFO.timings}</small>
                </div>
              </div>
            </div>

            <div className="pv-grid-2">
              <div className="pv-card">
                <div className="pv-card-body">
                  <h2 className="pv-card-title" style={{ fontSize: '1.4rem', marginBottom: 16 }}>
                    Appointment Enquiry Form
                  </h2>
                  <form onSubmit={handleContactSubmit} style={{ display: 'grid', gap: 14 }}>
                    <input
                      type="text"
                      placeholder="Your Full Name *"
                      className="pv-form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      className="pv-form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="pv-form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="Treatment / Query (e.g. Braces, Implant, RCT)"
                      className="pv-form-input"
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                    />
                    <textarea
                      rows={4}
                      placeholder="Message"
                      className="pv-form-input"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                    {formStatus.msg && (
                      <div
                        style={{
                          padding: '10px 14px',
                          borderRadius: 8,
                          fontSize: 14,
                          background: formStatus.type === 'error' ? '#fef2f2' : '#f0fdf4',
                          color: formStatus.type === 'error' ? '#b91c1c' : '#15803d',
                        }}
                      >
                        {formStatus.msg}
                      </div>
                    )}
                    <button type="submit" className="pv-btn-red">
                      <Calendar size={16} /> Submit Enquiry
                    </button>
                  </form>
                </div>
              </div>

              <div className="pv-card">
                <div className="pv-card-body">
                  <h2 className="pv-card-title" style={{ fontSize: '1.4rem', marginBottom: 16 }}>
                    Clinic Location — Viman Nagar, Pune
                  </h2>
                  <iframe
                    title="Dr. Kadu's Dental & Orthodontic Clinic Location"
                    src="https://www.google.com/maps?q=Dr+Kadu's+Orthodontic+and+Dental+Clinic+Viman+Nagar+Pune&output=embed"
                    width="100%"
                    height="320"
                    style={{ border: 0, borderRadius: 10 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="pv-wrapper">
        <section className="pv-section">
          <div className="pv-container">
            <h1 className="pv-title">Page Not Found</h1>
            <p className="pv-subtitle" style={{ marginBottom: 24 }}>
              The requested page could not be found.
            </p>
            <button type="button" className="pv-btn-red" onClick={() => onNavigate('/')}>
              Back to Home
            </button>
          </div>
        </section>
      </div>
    );
  }

  const isTreatment = TREATMENT_SLUGS.has(cleanSlug);
  const heroImage = TREATMENT_IMAGES[cleanSlug];

  return (
    <div className="pv-wrapper">
      <div className="pv-hero">
        <div className="pv-container">
          <div className="pv-breadcrumb">
            <button type="button" onClick={() => onNavigate('/')}>Home</button>
            <span>/</span>
            {isTreatment && (
              <>
                <button type="button" onClick={() => onNavigate('/treatments/')}>Treatments</button>
                <span>/</span>
              </>
            )}
            <span>{page.title}</span>
          </div>
          <span className="pv-eyebrow">
            {isTreatment ? 'DENTAL TREATMENT' : cleanSlug === 'blog' ? 'DENTAL BLOG' : 'DR. KADU DENTAL CLINIC'}
          </span>
          <h1 className="pv-title">{page.title}</h1>
        </div>
      </div>

      <section className="pv-section">
        <div className="pv-container">
          {heroImage && (
            <img
              src={heroImage}
              alt={page.title}
              style={{
                width: '100%',
                maxHeight: 380,
                objectFit: 'cover',
                borderRadius: 14,
                marginBottom: 28,
                border: '1px solid #e5eaf2',
              }}
            />
          )}

          <div className="pv-prose">
            {page.headings?.h2?.map((h, idx) => (
              <h2 key={idx}>{h}</h2>
            ))}
            {page.paragraphs?.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            {page.lists?.map((list, idx) => (
              <ul key={idx}>
                {list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            ))}
          </div>

          {page.images?.length > 0 && (
            <div className="pv-grid-3" style={{ marginTop: 28 }}>
              {page.images.map((img, idx) => (
                <div
                  key={idx}
                  className="pv-card"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setLightboxImg(img.src)}
                >
                  <img src={img.src} alt={img.alt || page.title} className="pv-card-img" loading="lazy" />
                  {img.alt && (
                    <div className="pv-card-body" style={{ padding: 12 }}>
                      <small style={{ color: '#64748b' }}>{img.alt}</small>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {cleanSlug === 'treatments' && (
            <div className="pv-grid-3" style={{ marginTop: 24 }}>
              {MIGRATED_PAGES.filter((p) => TREATMENT_SLUGS.has(p.slug)).map((t) => (
                <div key={t.id} className="pv-card">
                  <img
                    src={TREATMENT_IMAGES[t.slug] || '/dental-assets/treatment-cosmetic.png'}
                    alt={t.title}
                    className="pv-card-img"
                    loading="lazy"
                  />
                  <div className="pv-card-body">
                    <h2 className="pv-card-title">{t.title}</h2>
                    <p className="pv-card-text">
                      {t.paragraphs?.[0]?.slice(0, 120) || 'Specialized dental care at Dr. Kadu\'s Clinic.'}...
                    </p>
                    <button
                      type="button"
                      className="pv-link-btn"
                      onClick={() => onNavigate(`/${t.slug}/`)}
                    >
                      Learn More <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {cleanSlug === 'blog' && (
            <div className="pv-grid-3" style={{ marginTop: 24 }}>
              {MIGRATED_POSTS.map((post) => (
                <div key={post.id} className="pv-card">
                  <div className="pv-card-body">
                    <span className="pv-eyebrow">{post.date?.slice(0, 10)}</span>
                    <h2 className="pv-card-title">{post.title}</h2>
                    <p className="pv-card-text">{post.excerpt || post.paragraphs?.[0]?.slice(0, 130)}</p>
                    <button
                      type="button"
                      className="pv-link-btn"
                      onClick={() => onNavigate(`/${post.slug}/`)}
                    >
                      Read More <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pv-cta-box">
            <div>
              <h2 style={{ margin: '0 0 6px', color: '#173477', fontSize: '1.35rem' }}>
                Ready to Schedule Your Dental Visit?
              </h2>
              <p style={{ margin: 0, color: '#64748b' }}>
                Book an appointment with Dr. Preeti Kadu in Viman Nagar, Pune.
              </p>
            </div>
            <button type="button" className="pv-btn-red" onClick={onBookAppointment}>
              <Calendar size={16} /> Book Appointment
            </button>
          </div>
        </div>
      </section>

      {lightboxImg && (
        <div className="pv-lightbox" onClick={() => setLightboxImg(null)}>
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxImg(null)}
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              background: '#ffffff',
              border: 'none',
              borderRadius: '50%',
              width: 40,
              height: 40,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} color="#173477" />
          </button>
          <img src={lightboxImg} alt="Gallery preview" />
        </div>
      )}
    </div>
  );
}
