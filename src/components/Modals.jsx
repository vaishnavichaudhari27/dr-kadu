import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, MapPin, Phone, Sparkles, X } from 'lucide-react';
import {
  ALL_CLINIC_TREATMENTS,
  CLINIC_INFO,
  DOCTOR_PROFILE,
  HERO_DATA,
} from '../data/clinicData';

/**
 * Interactive modals supporting every CTA on the Home Page:
 * - Book An Appointment (submits directly via WhatsApp pre-filled message)
 * - Watch Clinic Video (interactive clinic gallery & technology preview)
 * - Doctor Full Biography (Read More)
 * - Treatment Detail & View All 16 Treatments
 */
export default function Modals({ modalState, onClose, onBookAppointment }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: 'Orthodontic Treatment',
    date: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!modalState) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello Dr. Preeti Kadu's Clinic, I would like to book an appointment.\nName: ${formData.name}\nPhone: ${formData.phone}\nTreatment: ${formData.treatment}\nPreferred Date: ${formData.date || 'Earliest available'}\nNotes: ${formData.notes || 'None'}`
    );
    window.open(
      `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${msg}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  const closeAndReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeAndReset}
      >
        <motion.div
          className={`modal-card ${modalState.type === 'video' ? 'is-dark' : ''}`}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="modal-close-btn"
            onClick={closeAndReset}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {modalState.type === 'appointment' && (
            <div>
              <span className="eyebrow-pill" style={{ marginBottom: 10 }}>
                BOOK APPOINTMENT
              </span>
              <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
                Schedule Your Visit
              </h3>
              <p style={{ fontSize: 14, color: '#466361' }}>
                {CLINIC_INFO.name} — {CLINIC_INFO.timings}
              </p>

              {submitted ? (
                <div style={{ padding: '28px 0', textAlign: 'center' }}>
                  <CheckCircle2
                    size={48}
                    color="#006B68"
                    style={{ margin: '0 auto 12px' }}
                  />
                  <h4 style={{ fontSize: 19, fontWeight: 700, marginBottom: 6 }}>
                    Request Ready on WhatsApp
                  </h4>
                  <p style={{ fontSize: 14, color: '#466361', marginBottom: 18 }}>
                    You can also call us directly at {CLINIC_INFO.phonePrimary} or{' '}
                    {CLINIC_INFO.phoneSecondary}.
                  </p>
                  <button
                    type="button"
                    className="btn-navy-pill"
                    onClick={closeAndReset}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form className="modal-form" onSubmit={handleSubmit}>
                  <div className="modal-form-row">
                    <input
                      required
                      type="text"
                      placeholder="Full Name *"
                      className="modal-input"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number *"
                      className="modal-input"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="modal-form-row">
                    <select
                      className="modal-input"
                      value={formData.treatment}
                      onChange={(e) =>
                        setFormData({ ...formData, treatment: e.target.value })
                      }
                    >
                      {ALL_CLINIC_TREATMENTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      className="modal-input"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Any dental concern or preferred time slot..."
                    className="modal-input"
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                  />
                  <button type="submit" className="btn-book-glow" style={{ justifyContent: 'center' }}>
                    <Calendar size={18} />
                    <span>Confirm via WhatsApp</span>
                  </button>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 14,
                      fontSize: 12.5,
                      color: '#466361',
                      marginTop: 4,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Phone size={13} color="#006B68" /> {CLINIC_INFO.phonePrimary}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <MapPin size={13} color="#006B68" /> Viman Nagar, Pune
                    </span>
                  </div>
                </form>
              )}
            </div>
          )}

          {modalState.type === 'video' && (
            <div>
              <div className="testimonial-eyebrow">CLINIC VIRTUAL TOUR</div>
              <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 14 }}>
                Inside {CLINIC_INFO.name}
              </h3>
              <div
                style={{
                  position: 'relative',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid rgba(214, 173, 98, 0.55)',
                  marginBottom: 16,
                }}
              >
                <img
                  src="/dental-assets/hero-clinic-interior.png"
                  alt="Modern treatment operatory at Dr. Kadu's Dental Clinic"
                  style={{
                    width: '100%',
                    height: 260,
                    objectFit: 'cover',
                    filter: 'hue-rotate(-34deg) saturate(0.95)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, transparent 40%, rgba(0, 77, 74, 0.9) 100%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 18,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: '#E8C98A' }}>
                      State-of-the-Art Sterilized Operatory
                    </div>
                    <div style={{ fontSize: 13, color: '#E5F4EF' }}>
                      Equipped with Sol Dental Laser, Damon Braces &amp; Nobel Biocare Implants
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                <img
                  src="/dental-assets/doctor-clinic-interior.png"
                  alt="Clinic Chair and X-Ray Monitor"
                  style={{
                    width: '100%',
                    height: 110,
                    objectFit: 'cover',
                    borderRadius: 12,
                    filter: 'hue-rotate(-34deg) saturate(0.95)',
                  }}
                />
                <img
                  src="/dental-assets/dental-mirror-closeup.png"
                  alt="Precision Dental Examination"
                  style={{ width: '100%', height: 110, objectFit: 'cover', borderRadius: 12 }}
                />
              </div>
              <a
                href={CLINIC_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-book-glow"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>Watch Clinic Videos on YouTube</span>
              </a>
            </div>
          )}

          {modalState.type === 'doctor' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
                <img
                  src={HERO_DATA.doctorImage}
                  alt={DOCTOR_PROFILE.name}
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid #D6AD62',
                  }}
                />
                <div>
                  <span className="eyebrow-pill" style={{ marginBottom: 6 }}>
                    {DOCTOR_PROFILE.eyebrow}
                  </span>
                  <h3 style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.15 }}>
                    {DOCTOR_PROFILE.name}
                  </h3>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#006B68' }}>
                    {DOCTOR_PROFILE.role}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: '#172D2C', marginBottom: 12 }}>
                {DOCTOR_PROFILE.shortBio}
              </p>
              {DOCTOR_PROFILE.extendedBio.map((para, idx) => (
                <p
                  key={idx}
                  style={{ fontSize: 14.5, lineHeight: 1.7, color: '#172D2C', marginBottom: 12 }}
                >
                  {para}
                </p>
              ))}

              <div
                style={{
                  background: '#E5F4EF',
                  borderRadius: 14,
                  padding: 16,
                  marginTop: 14,
                  marginBottom: 18,
                  border: '1px solid rgba(214, 173, 98, 0.35)',
                }}
              >
                {DOCTOR_PROFILE.highlights.map((h) => (
                  <div
                    key={h}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: '#172D2C',
                      marginBottom: 6,
                    }}
                  >
                    <Sparkles size={14} color="#006B68" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="btn-navy-pill"
                onClick={onBookAppointment}
              >
                <Calendar size={17} />
                <span>Book Consultation with Dr. Preeti Kadu</span>
              </button>
            </div>
          )}

          {modalState.type === 'treatment' && modalState.treatment && (
            <div>
              <img
                src={modalState.treatment.image}
                alt={modalState.treatment.title}
                style={{
                  width: '100%',
                  height: 210,
                  objectFit: 'cover',
                  borderRadius: 16,
                  marginBottom: 18,
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <img
                  src={modalState.treatment.icon}
                  alt=""
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    filter: 'hue-rotate(-34deg) saturate(0.92)',
                  }}
                />
                <div>
                  <h3 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>
                    {modalState.treatment.title}
                  </h3>
                  {modalState.treatment.subtitle && (
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: '#006B68' }}>
                      {modalState.treatment.subtitle}
                    </span>
                  )}
                </div>
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: '#172D2C', marginBottom: 22 }}>
                {modalState.treatment.fullDesc}
              </p>
              <button
                type="button"
                className="btn-book-glow"
                onClick={onBookAppointment}
              >
                <Calendar size={17} />
                <span>Book {modalState.treatment.title}</span>
              </button>
            </div>
          )}

          {modalState.type === 'all-treatments' && (
            <div>
              <span className="eyebrow-pill" style={{ marginBottom: 10 }}>
                ALL SPECIALIZED SERVICES
              </span>
              <h3 style={{ fontSize: 23, fontWeight: 800, marginBottom: 6 }}>
                Complete Dental &amp; Orthodontic Treatments
              </h3>
              <p style={{ fontSize: 13.5, color: '#466361', marginBottom: 18 }}>
                Every procedure offered at Dr. Kadu&apos;s Orthodontic And Dental Clinic, Viman Nagar, Pune.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 10,
                  marginBottom: 22,
                }}
              >
                {ALL_CLINIC_TREATMENTS.map((name) => (
                  <div
                    key={name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: '#E5F4EF',
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: '#172D2C',
                    }}
                  >
                    <CheckCircle2 size={15} color="#006B68" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="btn-navy-pill"
                onClick={onBookAppointment}
              >
                <Calendar size={17} />
                <span>Book An Appointment</span>
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
