/**
 * Hero Section Component
 * v5 — saturated brand-green hero: green gradient with a faint grid and
 * scattered outline tech icons, white display headline with a lime accent
 * word, white/glass pill CTAs, a capability row, and floating white
 * "product" mockups on the right.
 * The mockups are decorative illustrations, not real client screenshots.
 */

"use client";

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight, Sparkles, Code2, Smartphone, BrainCircuit, BarChart3,
  Cpu, Database, Cloud, Laptop, Wifi, Bot, Globe, Server, Terminal, LineChart,
} from 'lucide-react';

// Faint outline icons scattered across the hero background (decorative)
const bgIcons = [
  { icon: Cpu, className: 'w-12 h-12 top-[14%] left-[3%] rotate-[-12deg]' },
  { icon: Cloud, className: 'w-14 h-14 top-[8%] left-[38%] rotate-[8deg]' },
  { icon: Database, className: 'w-10 h-10 top-[58%] left-[44%] rotate-[-6deg]' },
  { icon: Laptop, className: 'w-14 h-14 bottom-[10%] left-[6%] rotate-[10deg]' },
  { icon: Wifi, className: 'w-10 h-10 top-[30%] left-[50%] rotate-[14deg]' },
  { icon: Bot, className: 'w-12 h-12 bottom-[16%] right-[4%] rotate-[-10deg]' },
  { icon: Globe, className: 'w-12 h-12 top-[6%] right-[8%] rotate-[6deg]' },
  { icon: Server, className: 'w-10 h-10 top-[44%] right-[2%] rotate-[12deg]' },
  { icon: Terminal, className: 'w-10 h-10 bottom-[6%] left-[36%] rotate-[-8deg]' },
  { icon: LineChart, className: 'w-12 h-12 top-[70%] left-[24%] rotate-[6deg]' },
];

const capabilities = [
  { label: 'Web', icon: Code2 },
  { label: 'Mobile apps', icon: Smartphone },
  { label: 'AI & automation', icon: BrainCircuit },
  { label: 'Data', icon: BarChart3 },
];

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };
  const float = (y, duration, delay = 0) =>
    reduceMotion
      ? {}
      : { animate: { y: [0, y, 0] }, transition: { duration, repeat: Infinity, ease: 'easeInOut', delay } };

  return (
    <section aria-label="Hero" className="relative overflow-hidden hero-green pt-32 sm:pt-40 pb-28 sm:pb-36">
      {/* Background: grid lines + scattered outline icons */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="grid-lines" />
        {bgIcons.map(({ icon: Icon, className }, i) => (
          <Icon key={i} className={`hero-icon ${className}`} strokeWidth={1.25} />
        ))}
      </div>

      <div className="relative container-site">
        <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-14 lg:gap-10 items-center">
          {/* Copy */}
          <motion.div variants={containerVariants} initial={reduceMotion ? 'visible' : 'hidden'} animate="visible">
            <motion.div variants={itemVariants} className="mb-7">
              <span className="badge-on-green">
                <Sparkles className="w-3.5 h-3.5 text-lime-300" aria-hidden="true" />
                Tech · Data · Innovation · Support
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight text-white mb-7"
            >
              Build smarter.
              <br />
              <span className="text-lime-300">Grow</span> together.
            </motion.h1>

            <motion.p variants={itemVariants} className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-10">
              Abuhub is an independent technology, data &amp; innovation hub. We design and
              engineer web, mobile and AI products, then stay on as a hands-on growth partner
              for the businesses and organizations we work with.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-12">
              <Link href="#contact" className="btn-pill-white text-base px-7 py-3.5">
                Start a project
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/projects" className="btn-pill-glass text-base px-7 py-3.5">
                See our work
              </Link>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60 mb-4">What we build</p>
              <div className="flex flex-wrap gap-2.5">
                {capabilities.map(({ label, icon: Icon }) => (
                  <span key={label} className="chip-on-green">
                    <Icon className="w-4 h-4 text-lime-300" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Illustration: floating light mockups */}
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[24rem] sm:h-[28rem] hidden sm:block"
            aria-hidden="true"
          >

            {/* Browser / dashboard window */}
            <motion.div className="mockup-card w-[19rem] sm:w-[22rem] overflow-hidden" style={{ top: '1rem', right: 0 }} {...float(-12, 6)}>
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-ink-100 bg-canvas">
                <span className="w-2.5 h-2.5 rounded-full bg-red-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-300" />
                <span className="ml-3 h-5 flex-1 rounded-full bg-white border border-ink-100" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="h-2 w-16 rounded-full bg-ink-100 mb-2" />
                    <div className="text-lg font-bold font-display text-ink-900">Your dashboard</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">Growth</span>
                </div>
                <div className="flex items-end gap-2 h-24">
                  {[38, 55, 46, 70, 58, 84, 96].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-md ${i === 6 ? 'bg-brand-500' : 'bg-brand-100'}`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              className="mockup-card w-44 sm:w-48 p-3 rounded-[1.75rem]"
              style={{ bottom: 0, left: 0 }}
              {...float(10, 7, 1)}
            >
              <div className="rounded-[1.25rem] bg-canvas p-4">
                <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-ink-100" />
                <div className="w-10 h-10 rounded-2xl bg-brand-gradient mb-3" />
                <div className="space-y-2 mb-4">
                  <div className="h-2 rounded-full bg-ink-100 w-full" />
                  <div className="h-2 rounded-full bg-ink-100/70 w-4/5" />
                  <div className="h-2 rounded-full bg-ink-100/70 w-3/5" />
                </div>
                <div className="h-9 rounded-full bg-ink-900 flex items-center justify-center">
                  <div className="w-14 h-1.5 rounded-full bg-white/60" />
                </div>
              </div>
            </motion.div>

            {/* AI chip */}
            <motion.div
              className="mockup-card px-4 py-3 flex items-center gap-2.5"
              style={{ bottom: '2.5rem', right: '1.5rem' }}
              {...float(-8, 5, 0.5)}
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-50">
                <Sparkles className="w-4 h-4 text-brand-600" />
              </span>
              <div>
                <div className="text-xs font-semibold text-ink-900">AI assistant</div>
                <div className="text-[11px] text-ink-400">Automating workflows</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
