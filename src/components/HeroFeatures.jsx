import { Heart, Settings } from 'lucide-react';
import { HERO_DATA } from '../data/clinicData';

function ToothOutlineIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3C4.8 3 3 5 3 7.5c0 2.7 1.2 4.4 2 6.8.6 1.8.8 5 2.4 5.5 1.3.4 2.1-1.3 2.8-3.4.5-1.5 1.1-2.4 1.8-2.4s1.3.9 1.8 2.4c.7 2.1 1.5 3.8 2.8 3.4 1.6-.5 1.8-3.7 2.4-5.5.8-2.4 2-4.1 2-6.8C21 5 19.2 3 17 3c-1.8 0-3.2.9-5 .9S8.8 3 7 3z" />
    </svg>
  );
}

export default function HeroFeatures() {
  const renderIcon = (id) => {
    if (id === 'team') return <ToothOutlineIcon />;
    if (id === 'tech') return <Settings size={19} strokeWidth={1.9} />;
    return <Heart size={19} strokeWidth={1.9} />;
  };

  return (
    <div className="hero-features hero-feat-anim">
      {HERO_DATA.features.map((feat) => (
        <div key={feat.id} className="hero-feature-item">
          <div className="hero-feature-icon">{renderIcon(feat.id)}</div>
          <div className="hero-feature-text">
            <span>{feat.line1}</span>
            <span>{feat.line2}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
