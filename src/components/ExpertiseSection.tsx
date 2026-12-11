import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { EXPERTISE_AREAS } from '../data/profile';

interface ExpertiseSectionProps {
  reducedMotion: boolean;
}

const INITIAL_VISIBLE_COUNT = 4;

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({ reducedMotion }) => {
  const [expanded, setExpanded] = useState(false);

  const visibleAreas = expanded
    ? EXPERTISE_AREAS
    : EXPERTISE_AREAS.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      aria-labelledby="expertise-heading"
      className="pt-2"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <div className="mb-3.5 flex items-end justify-between gap-4 border-b border-[#B8C8D9]/12 pb-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#4B8FC5]">
              Áreas de Atuação
            </p>
            <h2
              id="expertise-heading"
              className="mt-1 font-display text-[17px] font-medium leading-snug text-[#EAF2F8] [text-wrap:balance]"
            >
              Cuidado urológico com experiência e tecnologia.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {visibleAreas.map((area, index) => (
            <motion.div
              key={area.id}
              initial={
                reducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : Math.min(index * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="liquid-glass-tile flex min-h-[54px] items-center px-3.5 py-2.5"
            >
              <span className="text-[13px] font-normal leading-snug text-[#EAF2F8]/95">
                {area.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-[12.5px] font-medium tracking-wide text-[#B8C8D9] transition-colors duration-200 hover:bg-[#142D4C]/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B8FC5]"
          >
            <span>
              {expanded
                ? 'Recolher áreas de atuação'
                : `Ver todas as áreas (${EXPERTISE_AREAS.length})`}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                expanded ? 'rotate-180' : 'rotate-0'
              }`}
              strokeWidth={1.75}
            />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
