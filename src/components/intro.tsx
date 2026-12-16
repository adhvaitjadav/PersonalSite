'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/button';
import { Icons } from '@/components/icons';
import { useSectionInView } from '@/hooks/use-section-in-view';

const ROLES = [
  'Full-Stack Developer',
  'Shopify Developer',
  'Founder @ Orca Enterprises',
];

const STATS = [
  { value: '10+', label: 'Production Builds' },
  { value: '4+', label: 'Years Shipping' },
  { value: '404', label: 'Excuses Found' },
];

export const Intro = () => {
  const { ref } = useSectionInView('Home');

  // Typewriter
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    if (isPaused) {
      const t = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(
      () => {
        if (isDeleting) {
          if (charCount > 0) {
            setCharCount((c) => c - 1);
          } else {
            setIsDeleting(false);
            setRoleIndex((i) => (i + 1) % ROLES.length);
          }
        } else {
          if (charCount < currentRole.length) {
            setCharCount((c) => c + 1);
          } else {
            setIsPaused(true);
          }
        }
      },
      isDeleting ? 35 : 75
    );
    return () => clearTimeout(t);
  }, [charCount, isDeleting, isPaused, roleIndex]);

  const displayedRole = ROLES[roleIndex].slice(0, charCount);
  return (
    <section
      ref={ref}
      id="home"
      className="my-8 flex scroll-mt-96 flex-col items-center gap-5 px-4 text-center sm:mt-28 sm:gap-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      >
        <div className="relative">
          <div className="border-primary/30 relative size-24 overflow-hidden rounded-full border-2 shadow-2xl sm:size-32 md:size-36">
            <Image
              src="/images/me.jpg"
              alt="AJ"
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 96px, 144px"
              priority
            />
          </div>
          <div className="border-background bg-primary absolute bottom-1 right-1 size-2.5 rounded-full border-[1.5px] sm:bottom-1.5 sm:right-1.5 sm:size-3" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="border-border/60 bg-muted/30 text-muted-foreground flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold"
      >
        <span className="relative flex size-2">
          <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-60" />
          <span className="bg-primary relative inline-flex size-2 rounded-full" />
        </span>
        Open to new roles
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-primary flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.3em] sm:text-xs"
      >
        <span className="min-w-[22ch] text-center">{displayedRole}</span>
        <span className="animate-pulse opacity-70">|</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="font-heading max-w-3xl text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
      >
        Hey, I&apos;m{' '}
        <span className="text-primary relative inline-block">
          AJ
          <svg
            className="text-primary/30 absolute -bottom-1 left-0 w-full"
            viewBox="0 0 100 8"
            fill="none"
          >
            <path
              d="M1 5.5C24 2 76 2 99 5.5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </span>
        .
        <br />
        <span className="text-muted-foreground text-lg font-medium tracking-normal sm:text-2xl md:text-3xl">
          I ship production commerce, end to end.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground max-w-lg px-2 text-sm leading-relaxed sm:text-[15px]"
      >
        Full-stack developer in Calgary working remote and async. I just built{' '}
        <a
          href="https://kinetusbiolabs.ca"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground decoration-primary/40 hover:decoration-primary font-semibold underline underline-offset-4 transition-colors"
        >
          Kinetus BioLabs
        </a>{' '}
        from scratch through my studio{' '}
        <a
          href="https://orcaenterprises.ca"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground decoration-primary/40 hover:decoration-primary font-semibold underline underline-offset-4 transition-colors"
        >
          Orca Enterprises
        </a>
        . Next.js, TypeScript, Shopify, GraphQL and the Linux boxes they run on.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="flex flex-wrap justify-center gap-2"
      >
        <Button asChild size="lg">
          <Link href="#contact">
            Hire me <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <a href="/Resume_AJ.pdf" download="Adhvait_Jadav_Resume.pdf">
            <Download className="mr-2 size-3.5" />
            Resume
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <Link
            href="https://www.linkedin.com/in/adhvaitjadav"
            aria-label="Linkedin"
            target="_blank"
          >
            <Icons.linkedin className="size-5" />
          </Link>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <Link
            href="https://github.com/adhvaitjadav"
            aria-label="Github"
            target="_blank"
          >
            <Icons.github className="size-5" />
          </Link>
        </Button>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="flex items-center gap-5 pt-1 sm:gap-8"
      >
        {STATS.map((stat, i) => (
          <div key={stat.label} className="flex items-center gap-5 sm:gap-8">
            <div className="text-center">
              <div className="text-primary font-heading text-xl font-black sm:text-2xl">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-[9px] font-medium uppercase tracking-widest sm:text-[10px]">
                {stat.label}
              </div>
            </div>
            {i < STATS.length - 1 && <div className="bg-border h-8 w-px" />}
          </div>
        ))}
      </motion.div>
    </section>
  );
};
