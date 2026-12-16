'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Lock, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/button';
import { Icons } from '@/components/icons';
import { useSectionInView } from '@/hooks/use-section-in-view';

const RESUME_CODE = '2024';

const STATS = [
  { value: '10+', label: 'Production Builds' },
  { value: '4+', label: 'Years Shipping' },
  { value: '404', label: 'Excuses Found' },
];

export const Intro = () => {
  const { ref } = useSectionInView('Home');
  const [showCvModal, setShowCvModal] = useState(false);
  const [cvCode, setCvCode] = useState('');
  const [cvError, setCvError] = useState(false);

  const closeCvModal = () => {
    setShowCvModal(false);
    setCvCode('');
    setCvError(false);
  };

  const handleCvDownload = () => {
    if (cvCode.trim() !== RESUME_CODE) {
      setCvError(true);
      return;
    }
    const link = document.createElement('a');
    link.href = '/Resume_AJ.pdf';
    link.download = 'Adhvait_Jadav_Resume.pdf';
    link.click();
    closeCvModal();
  };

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

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] sm:text-xs"
      >
        Full-Stack &amp; Shopify Developer
      </motion.p>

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
        <span className="text-muted-foreground mt-2 inline-block text-lg font-medium tracking-normal sm:text-2xl md:text-3xl">
          I build web apps and online stores that{' '}
          <span className="text-foreground">actually ship.</span>
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground max-w-xl px-2 text-sm leading-relaxed sm:text-[15px]"
      >
        Full-stack dev out of Calgary working with React, Next.js, TypeScript,
        Node and Shopify. Currently building internal tools and debugging
        production stores at Shopify while shipping custom e-commerce builds on
        the side.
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
        <Button
          variant="outline"
          size="lg"
          onClick={() => setShowCvModal(true)}
        >
          <Lock className="mr-2 size-3.5" />
          Resume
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

      {/* Resume password modal */}
      {showCvModal &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={closeCvModal}
          >
            <div className="bg-background/80 absolute inset-0 backdrop-blur-md" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card border-border relative w-full max-w-sm overflow-hidden rounded-2xl border p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeCvModal}
                aria-label="Close"
                className="hover:bg-muted/40 absolute right-3 top-3 rounded-lg p-1.5 transition-colors"
              >
                <X className="size-4" />
              </button>

              <div className="mb-5 flex items-center gap-3 text-left">
                <div className="bg-primary/10 flex size-10 items-center justify-center rounded-xl">
                  <Lock className="text-primary size-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold">Grab my resume</h3>
                  <p className="text-muted-foreground text-xs">
                    Enter the code and it&apos;s yours
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <input
                  type="password"
                  inputMode="numeric"
                  value={cvCode}
                  onChange={(e) => {
                    setCvCode(e.target.value);
                    setCvError(false);
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleCvDownload()}
                  placeholder="Enter code"
                  aria-label="Resume code"
                  className={`bg-muted/30 w-full rounded-xl border px-4 py-3 text-center text-lg font-bold tracking-[0.5em] outline-none transition-all placeholder:text-sm placeholder:font-normal placeholder:tracking-normal ${
                    cvError
                      ? 'border-destructive/60 text-destructive'
                      : 'focus:border-primary/50 border-border'
                  }`}
                  autoFocus
                />
                {cvError && (
                  <p className="text-destructive text-center text-xs">
                    Wrong code. Try again.
                  </p>
                )}
                <button
                  onClick={handleCvDownload}
                  className="bg-primary text-primary-foreground flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold tracking-wide transition-all duration-200 hover:opacity-90"
                >
                  <Download className="size-4" />
                  Download
                </button>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </section>
  );
};
