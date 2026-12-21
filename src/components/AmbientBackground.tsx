import React from 'react';

const SPARKS = [
  { left: '8%', top: '18%', delay: '0s', duration: '9s', size: 4 },
  { left: '22%', top: '65%', delay: '2s', duration: '11s', size: 3 },
  { left: '38%', top: '24%', delay: '4s', duration: '10s', size: 5 },
  { left: '54%', top: '76%', delay: '1.5s', duration: '12s', size: 3 },
  { left: '72%', top: '30%', delay: '3s', duration: '9.5s', size: 4 },
  { left: '88%', top: '58%', delay: '0.8s', duration: '11.5s', size: 3 },
  { left: '64%', top: '12%', delay: '5s', duration: '10.5s', size: 4 },
  { left: '15%', top: '85%', delay: '2.6s', duration: '13s', size: 3 },
];

export const AmbientBackground: React.FC = () => {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />
      <div className="ambient-orb orb-3" />
      <div className="ambient-grid" />
      <div className="ambient-sparks">
        {SPARKS.map((s, idx) => (
          <span
            key={idx}
            className="spark-dot"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
};
