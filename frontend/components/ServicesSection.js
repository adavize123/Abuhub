/**
 * Services Section — v5
 * Live services from the API as white cards: navy icon tile, Fraunces
 * title, short description and a JetBrains Mono "stack" footer strip.
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fetchServices } from '../lib/api/client';
import { getServiceIcon } from '../lib/serviceIcons';

/* Presentation-only extras keyed by service name */
const EXTRAS = {
  'web development': { stack: ['Next.js', 'React', 'Node', 'Firebase'], tag: 'Most requested' },
  'app development': { stack: ['React Native', 'Flutter', 'Expo'] },
  'ui/ux design': { stack: ['Figma', 'Prototyping', 'Design systems'] },
  'data analysis': { stack: ['Python', 'SQL', 'Power BI'] },
  'ai training': { stack: ['Workshops', 'Cohorts', '1:1'], tag: 'New' },
  'business support': { stack: ['Strategy', 'Operations', 'Growth'] },
};
const extrasFor = (name) => EXTRAS[(name || '').trim().toLowerCase()] || {};

const ORDER = ['web development', 'app development', 'ui/ux design', 'data analysis', 'ai training', 'business support'];
const sortServices = (list) =>
  [...list].sort((a, b) => {
    const ia = ORDER.indexOf((a.serviceName || '').toLowerCase());
    const ib = ORDER.indexOf((b.serviceName || '').toLowerCase());
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

function CardSkeleton() {
  return (
    <div className="card-studio p-6 sm:p-7 animate-pulse">
      <div className="w-11 h-11 rounded-xl bg-canvas-2 mb-5" />
      <div className="h-6 bg-canvas-2 rounded mb-3 w-2/3" />
      <div className="h-3 bg-canvas-2 rounded mb-2" />
      <div className="h-3 bg-canvas-2 rounded w-5/6" />
      <div className="h-10 bg-canvas rounded-xl mt-6" />
    </div>
  );
}

export function ServiceCard({ service, index = 0 }) {
  const Icon = getServiceIcon(service.serviceName);
  const { stack, tag } = extrasFor(service.serviceName);
  return (
    <Link
      href={`/services/view?id=${encodeURIComponent(service.id)}`}
      className="card-studio card-studio-hover group p-6 sm:p-7 h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="icon-tile">
          <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        {tag && <span className="pill-mint">{tag}</span>}
      </div>
      <h3 className="text-[1.55rem] leading-tight text-ink-900 mb-2.5 group-hover:text-brand-700 transition-colors">
        {service.serviceName}
      </h3>
      <p className="text-ink-500 text-[0.94rem] leading-relaxed flex-1 line-clamp-3">
        {service.shortDescription || service.description}
      </p>
      {stack ? (
        <div className="card-foot">
          {stack.map((s, i) => (
            <span key={s}>
              {i > 0 && <span className="text-[#B5AE9D] mr-2">/</span>}
              {s}
            </span>
          ))}
        </div>
      ) : (
        <div className="card-foot">{service.pricing || 'Custom quote'}</div>
      )}
      <span className="sr-only">Learn more about {service.serviceName} (item {index + 1})</span>
    </Link>
  );
}

export default function ServicesSection() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let mounted = true;
    fetchServices({ isActive: true })
      .then((data) => mounted && setServices(data && data.length ? sortServices(data) : defaultServices))
      .catch(() => mounted && setServices(defaultServices))
      .finally(() => mounted && setIsLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow-studio mb-4">What we do</p>
            <h2 id="services-title" className="heading-lg">
              Six disciplines.
              <br />
              One team that ships.
            </h2>
            <p className="lead mt-4">
              Strategy, design, engineering and data under one roof, so nothing gets lost between agencies.
            </p>
          </div>
          <Link href="/#contact" className="btn-pill-ghost self-start md:self-auto">
            Discuss your project
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
            {[...Array(6)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="h-full"
                {...(reduceMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 18 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, amount: 0.2 },
                      transition: { duration: 0.5, delay: (index % 3) * 0.07 },
                    })}
              >
                <ServiceCard service={service} index={index} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const defaultServices = [
  { id: '1', serviceName: 'Web Development', shortDescription: 'Fast, accessible websites and web apps built on modern frameworks.' },
  { id: '2', serviceName: 'App Development', shortDescription: 'Native and cross-platform mobile apps your customers will keep.' },
  { id: '3', serviceName: 'UI/UX Design', shortDescription: 'Research-led interfaces that are clear, intuitive and on-brand.' },
  { id: '4', serviceName: 'Data Analysis', shortDescription: 'Dashboards and insight from the data your business already has.' },
  { id: '5', serviceName: 'AI Training', shortDescription: 'Hands-on AI and machine-learning training for teams and individuals.' },
  { id: '6', serviceName: 'Business Support', shortDescription: 'Strategic guidance and ongoing support as your business grows.' },
];
