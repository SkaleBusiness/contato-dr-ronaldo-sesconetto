import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { DOCTOR_PROFILE } from '../data/profile';

interface HeroPortraitProps {
  reducedMotion: boolean;
}

export const HeroPortrait: React.FC<HeroPortraitProps> = ({ reducedMotion }) => {
  const [imageError, setImageError] = useState(false);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 420], [0, reducedMotion ? 0 : 42]);

  return (
    <div className="relative w-full h-[46svh] min-h-[340px] max-h-[470px] overflow-hidden select-none hero-portrait-mask">
      {/* Subtle cool blue edge ambient halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 15, 32, 0.48) 0%, rgba(20, 45, 76, 0.12) 48%, transparent 100%)',
        }}
      />

      {/* Delicate bluish edge rim lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          boxShadow:
            'inset 18px 0 42px -12px rgba(75, 143, 197, 0.16), inset -18px 0 42px -12px rgba(40, 87, 128, 0.18)',
        }}
      />

      {/* Original untouched portrait with cinematic reveal & scroll parallax */}
      <motion.div
        style={{ y: parallaxY }}
        initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.055 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 1.05,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative h-full w-full will-change-transform"
      >
        {!imageError ? (
          <img
            src={DOCTOR_PROFILE.portraitUrl}
            alt={DOCTOR_PROFILE.portraitAlt}
            referrerPolicy="no-referrer"
            decoding="async"
            fetchPriority="high"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[50%_13%]"
            style={{
              filter: 'contrast(1.03) saturate(0.95) brightness(0.96)',
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#142D4C] via-[#0B1B32] to-[#060F20]">
            <span className="font-display text-4xl font-semibold tracking-[0.2em] text-[#B8C8D9]/60">
              RS
            </span>
          </div>
        )}
      </motion.div>

      {/* Subtle cool sapphire color-grade glaze for seamless atmospheric unity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light opacity-30"
        style={{
          background:
            'linear-gradient(180deg, rgba(40, 87, 128, 0.35) 0%, rgba(11, 27, 50, 0.45) 100%)',
        }}
      />

      {/* Cinematic Midnight Blue bottom dissolve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] z-20"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 15, 32, 0) 0%, rgba(6, 15, 32, 0.38) 38%, rgba(6, 15, 32, 0.84) 72%, #060F20 100%)',
        }}
      />
    </div>
  );
};
