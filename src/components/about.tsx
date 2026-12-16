'use client';

import { motion } from 'framer-motion';

import { SectionHeading } from '@/components/section-heading';
import { Skills } from '@/components/skills';
import { useSectionInView } from '@/hooks/use-section-in-view';

const Hl = ({ children }: { children: React.ReactNode }) => (
  <span className="text-foreground font-semibold">{children}</span>
);

const journey = [
  {
    label: 'How I got here',
    body: (
      <>
        I got into development building custom Shopify themes and storefronts
        for e-commerce brands. From there I moved into full-stack work as the
        sole developer at <Hl>Hodder Construction</Hl> where I owned everything
        from a React and Node.js employee portal to an online store, client web
        apps and the Linux servers behind them.
      </>
    ),
  },
  {
    label: 'At Shopify',
    body: (
      <>
        I&apos;m part of the team at <Hl>Shopify</Hl> where I dig into complex
        production storefront and API issues for merchants and build internal
        analytics tools that teams across the company use every day.
      </>
    ),
  },
  {
    label: 'Client work',
    body: (
      <>
        Through <Hl>Orca Enterprises</Hl> I build custom storefronts and
        full-stack platforms for clients. The latest is a ground-up e-commerce
        store and admin system for <Hl>Kinetus BioLabs</Hl>.
      </>
    ),
  },
];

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

      <div className="mt-2 w-full max-w-2xl">
        <p className="font-heading mx-auto max-w-xl text-center text-xl font-black leading-snug tracking-tight sm:text-2xl">
          I like building things that are{' '}
          <span className="text-primary">fast</span> and{' '}
          <span className="text-primary">clean</span> and solve real problems
          without overcomplicating the stack.
        </p>

        <ol className="border-border/60 relative mt-10 space-y-8 border-l pl-6 text-left sm:pl-8">
          {journey.map((step) => (
            <li key={step.label} className="relative">
              <span className="bg-background border-primary absolute left-[-31px] top-1 size-3 rounded-full border-2 sm:left-[-39px]" />
              <p className="text-primary mb-1.5 text-[10px] font-black uppercase tracking-[0.18em]">
                {step.label}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <p className="text-muted-foreground mt-10 text-center text-sm leading-relaxed sm:text-[15px]">
          I&apos;ve worked remotely for years and thrive in environments with
          high ownership and room to ship. Away from the keyboard you&apos;ll
          mostly find me lifting at the local gym, travelling, gaming or
          watching UFC.
        </p>
      </div>

      <Skills />
    </motion.section>
  );
};
