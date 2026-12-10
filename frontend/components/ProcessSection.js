/**
 * Process Section
 * "How we work" timeline — green band (matches the hero), white step cards
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useScrollAnimation } from '../lib/hooks/useScrollAnimation';
import TiltCard from './TiltCard';
import { Search, PenTool, Hammer, Rocket, Cpu, Cloud, Code2, Settings, GitBranch, Lightbulb } from 'lucide-react';

// Faint outline icons scattered across the green background (decorative)
const bgIcons = [
  { icon: Cpu, className: 'w-12 h-12 top-[10%] left-[4%] rotate-[-12deg]' },
  { icon: Cloud, className: 'w-14 h-14 top-[8%] right-[8%] rotate-[8deg]' },
  { icon: Code2, className: 'w-10 h-10 bottom-[12%] left-[10%] rotate-[10deg]' },
  { icon: Settings, className: 'w-12 h-12 bottom-[8%] right-[5%] rotate-[-8deg]' },
  { icon: GitBranch, className: 'w-10 h-10 top-[40%] left-[1%] rotate-[6deg]' },
  { icon: Lightbulb, className: 'w-10 h-10 top-[34%] right-[2%] rotate-[-10deg]' },
];

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'We dig into your goals, users and constraints to scope a plan that fits your budget and timeline.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Design',
    description: 'Wireframes and prototypes that we validate with you before a single line of production code is written.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'Build',
    description: 'Agile sprints with weekly demos — you see progress continuously, not just at the finish line.',
    icon: Hammer,
  },
  {
    number: '04',
    title: 'Grow',
    description: 'Launch, then iterate. We monitor real usage data and keep improving with you post-launch.',
    icon: Rocket,
  },
];

export default function ProcessSection() {
  const reduceMotion = useReducedMotion();
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, type: 'spring', stiffness: 90 } },
  };

  return (
    <section ref={ref} className="hero-green py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="grid-lines" />
        {bgIcons.map(({ icon: Icon, className }, i) => (
          <Icon key={i} className={`hero-icon ${className}`} strokeWidth={1.25} />
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="eyebrow-on-green">How we work</span>
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mt-4 mb-4 text-white">
            A process built for clarity, not chaos
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            No black boxes. Every engagement follows the same transparent four-stage path.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView={isVisible ? 'visible' : 'hidden'}
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          {steps.map((step) => (
            <motion.div key={step.number} variants={itemVariants} className="h-full">
              <TiltCard intensity={5} className="h-full">
                <div className="card-studio card-studio-hover p-6 pt-8 relative h-full !border-white/0 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-brand-600" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-4xl font-bold font-display text-brand-100 select-none">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-bold font-poppins text-lg text-ink-900 mb-2">{step.title}</h3>
                  <p className="text-ink-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
