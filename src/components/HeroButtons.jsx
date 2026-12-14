import { ArrowRight, Calendar, ChevronRight } from 'lucide-react';

export default function HeroButtons({ onBookAppointment, onViewTreatments }) {
  return (
    <div className="hero-cta-row hero-cta-anim">
      <button
        type="button"
        className="btn-book-red"
        onClick={onBookAppointment}
      >
        <Calendar size={16} strokeWidth={2.2} />
        <span>Book An Appointment</span>
        <ArrowRight size={16} strokeWidth={2.5} />
      </button>

      <button
        type="button"
        className="btn-view-treatments"
        onClick={onViewTreatments}
      >
        <span>View Treatments</span>
        <span className="btn-play-circle">
          <ChevronRight size={12} strokeWidth={2.6} />
        </span>
      </button>
    </div>
  );
}
