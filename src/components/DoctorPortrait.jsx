import { HERO_DATA } from '../data/clinicData';
import DoctorInfoCard from './DoctorInfoCard';

export default function DoctorPortrait() {
  return (
    <div className="hero-right">
      <div className="hero-portal-wrap hero-portrait-anim">
        <div className="hero-glow-circle">
          <div className="hero-portrait-frame">
            <img
              src={HERO_DATA.doctorImage}
              alt="Dr. Preeti Kadu - Cosmetic and Aesthetic Dentist in Viman Nagar, Pune"
              className="hero-doctor-img"
            />
          </div>
        </div>

        <DoctorInfoCard />
      </div>
    </div>
  );
}
