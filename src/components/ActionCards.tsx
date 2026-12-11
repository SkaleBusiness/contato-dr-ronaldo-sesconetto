import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe, MapPin } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/profile';

interface ActionCardsProps {
  reducedMotion: boolean;
  pauseContinuous: boolean;
}

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12.04 2C6.52 2 2.04 6.48 2.04 12C2.04 13.76 2.5 15.48 3.38 17L2 22L7.14 20.65C8.62 21.46 10.31 21.9 12.04 21.9C17.56 21.9 22.04 17.42 22.04 11.9C22.04 9.24 21 6.74 19.12 4.86C17.24 2.98 14.74 2 12.04 2ZM17.88 16.09C17.64 16.77 16.47 17.39 15.91 17.47C15.41 17.54 14.78 17.57 14.08 17.35C13.66 17.22 13.11 17.04 12.42 16.74C9.5 15.48 7.59 12.53 7.44 12.33C7.29 12.13 6.25 10.75 6.25 9.31C6.25 7.87 7 7.16 7.27 6.87C7.54 6.58 7.86 6.5 8.06 6.5C8.26 6.5 8.46 6.5 8.63 6.51C8.81 6.52 9.06 6.44 9.3 7.02C9.55 7.62 10.14 9.07 10.21 9.22C10.29 9.37 10.34 9.54 10.24 9.74C10.14 9.94 10.09 10.07 9.94 10.24C9.79 10.42 9.63 10.64 9.49 10.78C9.34 10.93 9.19 11.09 9.36 11.39C9.53 11.69 10.13 12.66 11.02 13.45C12.16 14.47 13.12 14.78 13.42 14.93C13.72 15.08 13.9 15.05 14.07 14.85C14.25 14.65 14.82 13.98 15.02 13.68C15.22 13.38 15.42 13.43 15.69 13.53C15.96 13.63 17.41 14.34 17.71 14.49C18.01 14.64 18.21 14.71 18.28 14.84C18.35 14.96 18.35 15.56 17.88 16.09Z"
      fill="currentColor"
    />
  </svg>
);

export const ActionCards: React.FC<ActionCardsProps> = ({
  reducedMotion,
  pauseContinuous,
}) => {
  return (
    <section aria-label="Ações principais" className="flex flex-col gap-3">
      {/* Primary CTA: Agende sua consulta via WhatsApp */}
      <motion.a
        href={DOCTOR_PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics-event="whatsapp_schedule_click"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.65,
          delay: reducedMotion ? 0 : 0.42,
          ease: [0.16, 1, 0.3, 1],
        }}
        whileTap={reducedMotion ? undefined : { scale: 0.978 }}
        className="group liquid-glass-primary flex items-center justify-between gap-4 overflow-hidden px-5 py-4 min-h-[76px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8FC5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060F20]"
      >
        {/* Subtle internal luminance layer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(90% 110% at 15% 0%, rgba(255, 255, 255, 0.14) 0%, rgba(75, 143, 197, 0.08) 45%, transparent 75%)',
          }}
        />

        {/* Animated diagonal shimmer reflection */}
        {!pauseContinuous && (
          <span
            aria-hidden="true"
            className="cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.18) 50%, transparent 100%)',
            }}
          />
        )}

        <div className="relative z-10 flex items-center gap-4 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 text-white transition-transform duration-200 group-hover:scale-[1.04]"
            style={{
              background:
                'linear-gradient(135deg, rgba(75, 143, 197, 0.45) 0%, rgba(20, 45, 76, 0.72) 100%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.32)',
            }}
          >
            <WhatsAppIcon className="h-[22px] w-[22px] text-white" />
          </div>

          <div className="min-w-0">
            <p className="font-display text-[17px] font-semibold leading-tight tracking-[-0.01em] text-white">
              Agende sua consulta
            </p>
            <p className="mt-1 text-[13px] font-normal leading-tight text-[#EAF2F8]/85 tabular-nums">
              Atendimento pelo WhatsApp · {DOCTOR_PROFILE.whatsappDisplay}
            </p>
          </div>
        </div>

        <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-white/14">
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </span>
      </motion.a>

      {/* Secondary CTA: Localização do consultório */}
      <motion.a
        href={DOCTOR_PROFILE.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics-event="clinic_location_click"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.65,
          delay: reducedMotion ? 0 : 0.52,
          ease: [0.16, 1, 0.3, 1],
        }}
        whileTap={reducedMotion ? undefined : { scale: 0.98 }}
        className="group liquid-glass-smoked flex items-center justify-between gap-4 overflow-hidden px-5 py-3.5 min-h-[68px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8FC5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060F20]"
      >
        <div className="relative z-10 flex items-center gap-4 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8C8D9]/20 bg-[#142D4C]/60 text-[#B8C8D9] transition-all duration-200 group-hover:border-[#4B8FC5]/45 group-hover:text-white">
            <MapPin
              className="h-[19px] w-[19px] transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.85}
            />
          </div>

          <div className="min-w-0">
            <p className="font-display text-[15.5px] font-medium leading-tight tracking-[-0.005em] text-[#EAF2F8]">
              Localização do consultório
            </p>
            <p className="mt-1 text-[13px] font-normal leading-tight text-[#B8C8D9]/80">
              Veja como chegar · {DOCTOR_PROFILE.clinicName}
            </p>
          </div>
        </div>

        <ArrowRight
          className="relative z-10 h-4 w-4 shrink-0 text-[#B8C8D9]/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white"
          strokeWidth={1.85}
        />
      </motion.a>

      {/* Third CTA: Site oficial */}
      <motion.a
        href={DOCTOR_PROFILE.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics-event="official_website_click"
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.65,
          delay: reducedMotion ? 0 : 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        whileTap={reducedMotion ? undefined : { scale: 0.98 }}
        className="group liquid-glass-smoked flex items-center justify-between gap-4 overflow-hidden px-5 py-3.5 min-h-[68px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8FC5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060F20]"
      >
        <div className="relative z-10 flex items-center gap-4 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8C8D9]/20 bg-[#142D4C]/60 text-[#B8C8D9] transition-all duration-200 group-hover:border-[#4B8FC5]/45 group-hover:text-white">
            <Globe
              className="h-[19px] w-[19px] transition-transform duration-300 group-hover:rotate-12"
              strokeWidth={1.85}
            />
          </div>

          <div className="min-w-0">
            <p className="font-display text-[15.5px] font-medium leading-tight tracking-[-0.005em] text-[#EAF2F8]">
              Site oficial
            </p>
            <p className="mt-1 truncate text-[13px] font-normal leading-tight text-[#B8C8D9]/80">
              {DOCTOR_PROFILE.websiteDisplay}
            </p>
          </div>
        </div>

        <ArrowRight
          className="relative z-10 h-4 w-4 shrink-0 text-[#B8C8D9]/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white"
          strokeWidth={1.85}
        />
      </motion.a>
    </section>
  );
};
