import { useEffect, useState } from 'react';
import { Calendar, Users } from 'lucide-react';
import { CLINIC_STATS } from '../data/clinicData';

function GoogleGLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  );
}

function AnimatedCounter({ target, suffix = '', decimals = 0, formatLocale = false }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : formatLocale
        ? Math.round(display).toLocaleString('en-US')
        : Math.round(display).toString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatisticsPanel() {
  const renderStatIcon = (id) => {
    if (id === 'experience') return <Calendar size={24} strokeWidth={1.9} />;
    if (id === 'rating') return <GoogleGLogo />;
    return <Users size={24} strokeWidth={1.9} />;
  };

  return (
    <div className="stats-bar-wrap hero-stats-anim">
      <div className="stats-glass-bar">
        {CLINIC_STATS.map((stat) => (
          <div key={stat.id} className="stat-item">
            <div className="stat-icon-wrap">{renderStatIcon(stat.id)}</div>
            <div className="stat-text">
              <div className="stat-value-row">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  formatLocale={stat.formatLocale}
                />
                {stat.hasStar && (
                  <span className="stat-stars-inline" aria-label="5 stars">
                    ★★★★★
                  </span>
                )}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
