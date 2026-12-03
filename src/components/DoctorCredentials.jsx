import { Award } from 'lucide-react';

function BracesToothIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 4C4.8 4 3 5.8 3 8c0 2.5 1.1 4.1 1.9 6.3.6 1.7.8 4.7 2.2 5.2 1.2.4 2-1.2 2.7-3.2.5-1.4 1-2.3 1.7-2.3s1.2.9 1.7 2.3c.7 2 1.5 3.6 2.7 3.2 1.4-.5 1.6-3.5 2.2-5.2.8-2.2 1.9-3.8 1.9-6.3 0-2.2-1.8-4-4-4-1.7 0-3 .8-4.5.8S8.7 4 7 4z" />
      <line x1="4" y1="9.5" x2="20" y2="9.5" />
      <rect x="7" y="8" width="3" height="3" rx="0.5" />
      <rect x="14" y="8" width="3" height="3" rx="0.5" />
    </svg>
  );
}

function AlignerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 13c0-4.5 3.6-7.5 8-7.5s8 3 8 7.5c0 2.2-1.4 4-3.5 4-1.5 0-2.3-1.2-4.5-1.2S9 17 7.5 17C5.4 17 4 15.2 4 13z" />
      <line x1="8" y1="10" x2="8" y2="14.5" />
      <line x1="12" y1="8.5" x2="12" y2="14" />
      <line x1="16" y1="10" x2="16" y2="14.5" />
    </svg>
  );
}

const CREDENTIALS = [
  {
    id: 'exp',
    title: '16+',
    subtitle: 'Years of Experience',
    type: 'award',
  },
  {
    id: 'ortho',
    title: 'Orthodontics',
    subtitle: 'Specialist',
    type: 'braces',
  },
  {
    id: 'aligner',
    title: 'Certified',
    subtitle: 'Clear Aligner Practitioner',
    type: 'aligner',
  },
];

export default function DoctorCredentials() {
  const renderIcon = (type) => {
    if (type === 'award') return <Award size={24} strokeWidth={1.8} />;
    if (type === 'braces') return <BracesToothIcon />;
    return <AlignerIcon />;
  };

  return (
    <div className="dp-credentials-row">
      {CREDENTIALS.map((cred) => (
        <div key={cred.id} className="dp-cred-card dp-cred-anim">
          <div className="dp-cred-icon" aria-hidden="true">
            {renderIcon(cred.type)}
          </div>
          <div className="dp-cred-text">
            <strong>{cred.title}</strong>
            <span>{cred.subtitle}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
