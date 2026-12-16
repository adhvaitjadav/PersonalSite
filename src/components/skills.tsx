'use client';

import { motion } from 'framer-motion';

import { skillsData, stackGroups } from '@/lib/data';

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
    },
  }),
};

export const Skills = () => {
  return (
    <>
      <div className="mt-10 grid w-full grid-cols-5 gap-6 px-2 sm:grid-cols-5 sm:gap-10 sm:px-0 md:mt-14">
        {skillsData.map(({ icon, name }, index) => (
          <motion.div
            key={index}
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            custom={index}
            className="group flex flex-col items-center gap-2"
          >
            <div className="transition-transform duration-200 group-hover:scale-110">
              {icon}
            </div>
            <span className="text-muted-foreground group-hover:text-foreground text-[9px] font-semibold uppercase tracking-widest transition-colors duration-200 sm:text-[10px]">
              {name}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 w-full max-w-3xl space-y-4">
        {stackGroups.map((group) => (
          <div
            key={group.label}
            className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4"
          >
            <div className="text-primary w-40 shrink-0 text-[10px] font-black uppercase tracking-[0.15em]">
              {group.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="border-border/60 bg-muted/30 text-foreground/70 rounded-md border px-2 py-0.5 text-[11px] font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
