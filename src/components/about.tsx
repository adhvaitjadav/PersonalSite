'use client';

import { motion } from 'framer-motion';

import { SectionHeading } from '@/components/section-heading';
import { Skills } from '@/components/skills';
import { useSectionInView } from '@/hooks/use-section-in-view';
import { workPrinciples } from '@/lib/data';

export const About = () => {
  const { ref } = useSectionInView('About');

  return (
    <motion.section
      ref={ref}
      id="about"
      className="my-10 flex w-full scroll-mt-28 flex-col items-center px-4 md:mb-20"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
    >
      <SectionHeading heading="About Me" />

      <div className="mt-4 max-w-2xl space-y-4 text-center">
        <p className="text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
          I&apos;m AJ, a full-stack developer based in Calgary. I build
          e-commerce for a living. That means custom Next.js platforms like{' '}
          <span className="text-foreground font-semibold">Kinetus BioLabs</span>
          , Shopify stores and the internal tools that keep teams running. I
          started{' '}
          <span className="text-foreground font-semibold">
            Orca Enterprises
          </span>{' '}
          so I could take projects from the first call to production myself. At
          Shopify I work in the platform every day and build internal tooling
          that multiple teams now rely on.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
          I do my best work remote and async. Give me a clear problem and a repo
          and I&apos;ll come back with something shipped and documented. I like
          doing things properly instead of taking shortcuts.
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
          Off the keyboard I like to travel, play games, lift and watch UFC.
        </p>
      </div>

      {/* How I work */}
      <div className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
        {workPrinciples.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i }}
            viewport={{ once: true }}
            className="border-border/60 hover:border-primary/30 bg-card/40 rounded-2xl border p-5 text-left transition-colors"
          >
            <div className="text-primary mb-2 font-mono text-[10px] font-black uppercase tracking-[0.2em]">
              {String(i + 1).padStart(2, '0')} · How I work
            </div>
            <h3 className="mb-1.5 text-[15px] font-extrabold tracking-tight">
              {p.title}
            </h3>
            <p className="text-muted-foreground text-[13px] leading-relaxed">
              {p.body}
            </p>
          </motion.div>
        ))}
      </div>

      <Skills />
    </motion.section>
  );
};
