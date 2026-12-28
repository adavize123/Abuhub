/**
 * Work Section — v5
 * Featured projects from the API on a navy band, each in a browser frame
 * with its live URL, Fraunces title and a "Live preview" link.
 */

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { fetchProjects } from '../lib/api/client';

export const hostOf = (url) => {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return '';
  }
};

const KIND = {
  'zinchi-platform': 'Exam-prep platform · Web app',
  'naijaaccess-digital-accessibility-scorecard': 'Accessibility scorecard · Data platform',
  'nightowl-woodworks': 'Custom carpentry · Website',
  '3n-electrosmart-solutions': 'Electrical & solar services · Website',
};

export function ProjectFrame({ project, onDark = true, priority = false }) {
  const host = hostOf(project.liveUrl);
  const subtitle =
    KIND[project.slug] ||
    (Array.isArray(project.services) &&
      project.services.map((ps) => ps?.service?.serviceName || ps?.serviceName || (typeof ps === 'string' ? ps : '')).filter(Boolean).slice(0, 2).join(' · ')) ||
    '';
  return (
    <article
      className={`browser-frame h-full flex flex-col ${
        onDark ? 'bg-navy-2 border-white/[0.08] hover:border-leaf/50' : 'bg-white border-line hover:border-brand-500/50'
      }`}
    >
      <div className="browser-dots" aria-hidden="true">
        <i className={onDark ? 'bg-white/20' : 'bg-line'} />
        <i className={onDark ? 'bg-white/20' : 'bg-line'} />
        <i className={onDark ? 'bg-white/20' : 'bg-line'} />
        {host && <span className={`mono ml-2.5 text-[0.72rem] ${onDark ? 'text-white/50' : 'text-ink-400'}`}>{host}</span>}
      </div>
      <Link href={`/projects/view?slug=${encodeURIComponent(project.slug)}`} className="block overflow-hidden rounded-xl">
        {project.coverImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImageUrl}
            alt={`${project.title} homepage`}
            loading={priority ? 'eager' : 'lazy'}
            className="block w-full aspect-[16/8.6] object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full aspect-[16/8.6] bg-canvas-2" />
        )}
      </Link>
      <div className="flex items-end justify-between gap-4 px-2 pt-4 pb-1.5 mt-auto">
        <div className="min-w-0">
          <h3 className={`text-[1.35rem] leading-tight ${onDark ? 'text-white' : 'text-ink-900'}`}>
            <Link href={`/projects/view?slug=${encodeURIComponent(project.slug)}`} className="hover:underline underline-offset-4">
              {project.title.split(' — ')[0]}
            </Link>
          </h3>
          {subtitle && <p className={`text-[0.85rem] mt-0.5 ${onDark ? 'text-white/60' : 'text-ink-500'}`}>{subtitle}</p>}
        </div>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap ${onDark ? 'text-leaf' : 'text-brand-600'} hover:underline underline-offset-4`}
          >
            Live preview <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only">of {project.title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function WorkSection() {
  const [projects, setProjects] = useState([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let mounted = true;
    fetchProjects({ status: 'published' })
      .then((res) => {
        const list = Array.isArray(res) ? res : res?.data || [];
        const sorted = [...list].sort(
          (a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0) || (a.displayOrder ?? 99) - (b.displayOrder ?? 99)
        );
        if (mounted) setProjects(sorted.slice(0, 4));
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="work" aria-labelledby="work-title" className="section bg-navy text-white tex-leaf">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow-on-navy mb-4">Selected work</p>
            <h2 id="work-title" className="text-[2.15rem] sm:text-5xl leading-[1.06]">
              Products we&apos;ve shipped.
            </h2>
            <p className="text-white/70 text-lg mt-4">Live platforms used by real customers. Click through and try them.</p>
          </div>
          <Link href="/projects" className="btn-pill-glass self-start md:self-auto">
            View all projects
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-[22px]">
          {projects.length === 0
            ? [...Array(4)].map((_, i) => <div key={i} className="browser-frame bg-navy-2 border-white/[0.08] aspect-[16/10] animate-pulse" />)
            : projects.map((p, i) => (
                <motion.div
                  key={p.id}
                  {...(reduceMotion
                    ? {}
                    : {
                        initial: { opacity: 0, y: 22 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: true, amount: 0.25 },
                        transition: { duration: 0.55, delay: (i % 2) * 0.08 },
                      })}
                >
                  <ProjectFrame project={p} />
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
