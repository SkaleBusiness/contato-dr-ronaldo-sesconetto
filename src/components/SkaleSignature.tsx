import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SKALE_SIGNATURE } from '../data/profile';

interface SkaleSignatureProps {
  reducedMotion: boolean;
  pauseContinuous: boolean;
}

export const SkaleSignature: React.FC<SkaleSignatureProps> = ({
  reducedMotion,
  pauseContinuous,
}) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.footer
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reducedMotion ? 0 : 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="pt-2"
    >
      <motion.a
        href={SKALE_SIGNATURE.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — abrir Instagram"
        data-analytics-event="skale_signature_click"
        whileTap={reducedMotion ? undefined : { scale: 0.982 }}
        className="group liquid-glass-skale relative flex flex-row items-center justify-between gap-4 overflow-hidden px-5 py-4 min-h-[78px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8FC5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060F20]"
      >
        {/* Subtle luminous silver edge sweep */}
        {!pauseContinuous && (
          <span
            aria-hidden="true"
            className="skale-border-sweep pointer-events-none absolute top-0 left-0 h-px w-2/3"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(234, 242, 248, 0.55) 50%, transparent 100%)',
            }}
          />
        )}

        {/* Internal ambient reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[20px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(85% 120% at 85% 50%, rgba(75, 143, 197, 0.12) 0%, transparent 70%)',
          }}
        />

        {/* Left: Institutional Text + Instagram Handle */}
        <div className="relative z-10 flex-1 min-w-0 pr-1 text-left">
          <p className="font-sans text-[12px] sm:text-[13px] font-normal leading-snug tracking-[0.01em] text-[#EAF2F8]/95">
            {SKALE_SIGNATURE.label}
          </p>
          <p className="mt-1 font-sans text-[11.5px] sm:text-[12px] font-medium tracking-[0.02em] text-[#B8C8D9]/80 transition-colors duration-200 group-hover:text-white">
            {SKALE_SIGNATURE.instagramHandle}
          </p>
        </div>

        {/* Center: 1px Vertical Translucent Silver Divider */}
        <div
          aria-hidden="true"
          className="relative z-10 h-14 sm:h-16 w-px shrink-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(184, 200, 217, 0) 0%, rgba(184, 200, 217, 0.45) 50%, rgba(184, 200, 217, 0) 100%)',
          }}
        />

        {/* Right: Official Skale Marketing Logo (Larger & Prominent) */}
        <div className="relative z-10 flex shrink-0 items-center justify-end pl-1">
          {!logoError ? (
            <img
              src={SKALE_SIGNATURE.logoUrl}
              alt={SKALE_SIGNATURE.logoAlt}
              referrerPolicy="no-referrer"
              decoding="async"
              onError={() => setLogoError(true)}
              className="h-14 sm:h-[72px] w-auto max-w-[175px] sm:max-w-[225px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <span className="font-display text-xl font-semibold tracking-wider text-white">
              SKALE
            </span>
          )}
        </div>
      </motion.a>
    </motion.footer>
  );
};
