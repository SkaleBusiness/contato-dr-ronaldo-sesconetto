import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { DOCTOR_PROFILE } from './data/profile';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeroPortrait } from './components/HeroPortrait';
import { ActionCards } from './components/ActionCards';
import { ExpertiseSection } from './components/ExpertiseSection';
import { SkaleSignature } from './components/SkaleSignature';

export default function App() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [ambientPaused, setAmbientPaused] = useState(false);

  const disableContinuousMotion = prefersReducedMotion || ambientPaused;

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#060F20] text-[#EAF2F8]">
      {/* Multi-dimensional Midnight & Metallic Blue Ambient Backdrop */}
      <AmbientBackdrop reducedMotion={disableContinuousMotion} />

      {/* Centered Mobile-First Composition (480–520px max width on desktop) */}
      <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[500px] flex-col pb-8">
        {/* Hero Portrait: Full-width opening occupying ~45–50% of initial viewport */}
        <HeroPortrait reducedMotion={prefersReducedMotion} />

        {/* Content Stack */}
        <div className="relative z-20 -mt-16 flex flex-1 flex-col gap-5 px-5 sm:px-6">
          {/* Professional Identification seamlessly integrated into hero bottom gradient */}
          <header className="text-left">
            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-[26px] sm:text-[29px] font-semibold leading-[1.12] tracking-[0.06em] text-white [text-wrap:balance]"
            >
              {DOCTOR_PROFILE.displayName}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] sm:text-[12.5px] font-medium uppercase tracking-[0.16em] text-[#B8C8D9]"
            >
              <span className="text-[#4B8FC5] font-semibold">
                {DOCTOR_PROFILE.specialty}
              </span>
              <span aria-hidden="true" className="text-[#B8C8D9]/40">
                ·
              </span>
              <span className="tabular-nums">{DOCTOR_PROFILE.crm}</span>
              <span aria-hidden="true" className="text-[#B8C8D9]/40">
                ·
              </span>
              <span className="normal-case tracking-[0.04em] text-[#EAF2F8]/90">
                {DOCTOR_PROFILE.city}
              </span>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.33,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-3 max-w-[42ch] text-[14.5px] font-light leading-[1.55] tracking-[0.01em] text-[#EAF2F8]/85"
            >
              {DOCTOR_PROFILE.tagline}
            </motion.p>
          </header>

          {/* Primary WhatsApp Scheduling, Clinic Location & Official Website CTAs */}
          <ActionCards
            reducedMotion={prefersReducedMotion}
            pauseContinuous={disableContinuousMotion}
          />

          {/* Compact & Expandable Urology Areas of Expertise */}
          <ExpertiseSection reducedMotion={prefersReducedMotion} />

          {/* Mandatory Horizontal Skale Marketing Signature */}
          <SkaleSignature
            reducedMotion={prefersReducedMotion}
            pauseContinuous={disableContinuousMotion}
          />

          {/* Discreet accessibility toggle for continuous animations */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setAmbientPaused((prev) => !prev)}
              className="min-h-[36px] text-[11.5px] text-[#B8C8D9]/40 transition-colors hover:text-[#B8C8D9]/75 focus-visible:outline-none focus-visible:underline"
            >
              {ambientPaused ? 'Retomar animações contínuas' : 'Pausar animações contínuas'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
