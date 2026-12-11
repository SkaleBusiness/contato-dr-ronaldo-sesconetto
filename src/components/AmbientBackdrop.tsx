import React from 'react';

interface AmbientBackdropProps {
  reducedMotion: boolean;
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ reducedMotion }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060F20]"
    >
      {/* Base multidimensional radial depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(110% 70% at 50% 0%, rgba(20, 45, 76, 0.55) 0%, rgba(11, 27, 50, 0.42) 44%, rgba(6, 15, 32, 1) 82%)',
        }}
      />

      {/* Top metallic blue atmospheric glow */}
      <div
        className={`absolute -top-24 left-1/2 h-[420px] w-[540px] -translate-x-1/2 rounded-full blur-[110px] ${
          reducedMotion ? '' : 'ambient-orb-primary'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(75, 143, 197, 0.22) 0%, rgba(40, 87, 128, 0.14) 48%, transparent 75%)',
        }}
      />

      {/* Mid-lower sapphire refraction pool */}
      <div
        className={`absolute top-[42%] -right-28 h-[380px] w-[380px] rounded-full blur-[120px] ${
          reducedMotion ? '' : 'ambient-orb-secondary'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(40, 87, 128, 0.24) 0%, rgba(20, 45, 76, 0.12) 55%, transparent 78%)',
        }}
      />

      {/* Lower subtle navy specular reflection */}
      <div
        className="absolute bottom-[-8%] -left-24 h-[340px] w-[360px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(75, 143, 197, 0.14) 0%, rgba(11, 27, 50, 0.18) 55%, transparent 78%)',
        }}
      />

      {/* Subtle architectural vertical light beam on desktop */}
      <div
        className="hidden sm:block absolute inset-y-0 left-1/2 w-[560px] -translate-x-1/2 opacity-40"
        style={{
          background:
            'linear-gradient(180deg, rgba(75, 143, 197, 0.06) 0%, rgba(20, 45, 76, 0.03) 50%, transparent 100%)',
        }}
      />
    </div>
  );
};
