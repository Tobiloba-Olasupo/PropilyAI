'use client';

import { ArrowRight, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import type { FaqItem } from '../data/propilyContent';

const CHROME_EASE = [0.22, 1, 0.36, 1] as const;

interface SubpageHeroProps {
  eyebrow?: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  description: string;
  onOpenDemo: () => void;
  rightVisual: ReactNode;
}

export function SubpageHero({
  titlePrefix,
  titleAccent,
  titleSuffix = '',
  description,
  onOpenDemo,
  rightVisual,
}: SubpageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20">
      {/* Attached Grid Background Image (no extra gradient or fill) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/aistudio/hero_background_fe5777f7.png')",
        }}
      />

      <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: CHROME_EASE }}
              className="text-[clamp(2.25rem,4vw,3.45rem)] leading-[1.08] font-medium tracking-tight text-black"
            >
              {titlePrefix}
              <span className="text-[#009760]">{titleAccent}</span>
              {titleSuffix}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: CHROME_EASE }}
              className="mt-5 max-w-lg text-base leading-relaxed text-black sm:text-lg"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: CHROME_EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#009760] bg-[#009760] px-6 text-base font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#005B3A] hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760] sm:w-auto"
              >
                Book a Live Demo
              </button>
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] border-2 border-[#005B3A] bg-transparent px-6 text-base font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A] sm:w-auto"
              >
                Talk to Us
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: CHROME_EASE }}
          >
            {rightVisual}
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Border Matching Card Gradient Border Style */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#009760]/55 via-[#D2E6DC] to-[#16C784]/70"
      />
    </section>
  );
}

interface GradientBorderCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

export function GradientBorderCard({
  children,
  className = '',
  innerClassName = 'p-6 sm:p-7',
}: GradientBorderCardProps) {
  return (
    <div
      className={`group h-full rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] transition-all duration-250 hover:-translate-y-0.5 hover:from-[#009760]/80 hover:via-[#9EDAC0] hover:to-[#16C784]/90 hover:shadow-[0_12px_28px_rgba(0,40,25,0.07)] ${className}`}
    >
      <div className={`h-full rounded-[2px] bg-[#F3F6F4] ${innerClassName}`}>{children}</div>
    </div>
  );
}

interface SubpageFaqProps {
  subtitle: string;
  items: FaqItem[];
  onOpenDemo: () => void;
}

export function SubpageFaq({ subtitle, items, onOpenDemo }: SubpageFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: CHROME_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-medium tracking-tight text-black sm:text-[44px] sm:leading-[1.1]">
            Frequently asked questions.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-black sm:text-base">{subtitle}</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Emerald Gradient Support Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: CHROME_EASE }}
            className="lg:col-span-4"
          >
            <div className="flex h-full flex-col items-center justify-center rounded-[3px] bg-gradient-to-br from-[#004A30] via-[#007A4E] to-[#16C784] p-8 text-center text-white sm:p-10">
              <svg
                viewBox="0 0 64 64"
                className="h-16 w-16 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M27 12c-9.9 0-18 6.9-18 15.5 0 4.5 2.2 8.6 5.8 11.4l-1.9 7.1 7.6-3.7c2.1.6 4.3.9 6.5.9 9.9 0 18-6.9 18-15.5S36.9 12 27 12Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M46.5 26.5c4.7 2.5 7.8 6.8 7.8 11.8 0 3.7-1.7 7-4.5 9.4l1.4 5.5-5.8-2.9c-1.6.5-3.3.7-5.1.7-5.6 0-10.5-2.6-13-6.4 9-.6 16.7-6.3 18.8-14.2.3-1.3.4-2.6.4-3.9Z"
                  fill="#FFFFFF"
                  opacity="0.9"
                />
                <path
                  d="M24 23.2c0-1.9 1.5-3.2 3.4-3.2 1.8 0 3.2 1.1 3.2 2.8 0 1.4-.9 2.2-1.9 2.9-.9.6-1.4 1.1-1.4 2.1v.6"
                  stroke="#005B3A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="27.3" cy="32.2" r="1.6" fill="#005B3A" />
              </svg>

              <h3 className="mt-6 text-2xl font-medium tracking-tight text-white sm:text-[26px] sm:leading-[1.2]">
                Do you have more questions?
              </h3>
              <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-white/95">
                Our UK specialists are ready to walk your agency through setup, migration, and
                branch configuration.
              </p>

              <button
                type="button"
                onClick={onOpenDemo}
                className="mt-7 w-full max-w-[240px] cursor-pointer rounded-[3px] bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Talk to Our Team
              </button>
            </div>
          </motion.div>

          {/* Right Accordion List */}
          <div className="space-y-3.5 lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: CHROME_EASE }}
                  className={`rounded-[3px] border px-6 transition-colors duration-150 ${
                    isOpen
                      ? 'border-[#CFE3D8] bg-[#F3F6F4] py-5'
                      : 'border-[#E6EDE9] bg-[#F6F9F7] py-4.5 hover:border-[#CFE3D8]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
                  >
                    <span className="text-sm font-medium text-black sm:text-base">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-black">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: CHROME_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2.5 pr-8 text-sm leading-relaxed text-black">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SubpageBottomCtaProps {
  heading: string;
  subtitle?: string;
  onOpenDemo: () => void;
}

export function SubpageBottomCta({ heading, subtitle, onOpenDemo }: SubpageBottomCtaProps) {
  return (
    <section className="w-full bg-gradient-to-br from-[#002D1B] via-[#006640] to-[#12B87A] py-20 text-center sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: CHROME_EASE }}
        className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8"
      >
        <h2 className="mx-auto max-w-4xl text-3xl font-medium tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
          {heading}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
            {subtitle}
          </p>
        )}
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={onOpenDemo}
            className="group inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#005B3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F6F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <span>Book a Live Demo</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
