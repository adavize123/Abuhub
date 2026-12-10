/**
 * Projects Listing Page
 * Public projects portfolio — only publicationStatus=published records are shown.
 * No seed/sample projects are invented here — if nothing is published yet,
 * an honest empty state invites contact instead.
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fetchProjects } from '@/lib/api/client';
import { useScrollAnimation } from '@/lib/hooks/useScrollAnimation';
import { Hammer, FolderKanban, ExternalLink, ArrowRight } from 'lucide-react';

function ProjectCardSkeleton() {
  return (
    <div className="card-studio overflow-hidden animate-pulse">
      <div className="h-48 bg-canvas" />
      <div className="p-6">
        <div className="h-5 bg-canvas rounded mb-2" />
        <div className="h-5 bg-canvas rounded w-3/4 mb-4" />
        <div className="space-y-2">
          <div className="h-3 bg-canvas rounded" />
          <div className="h-3 bg-canvas rounded w-5/6" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 });

  useEffect(() => {
    const getProjects = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProjects({ publicationStatus: 'published' });
        setProjects(data || []);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
        setProjects([]);
      } finally {
        setIsLoading(false);
      }
    };
    getProjects();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative px-3 sm:px-6 pt-20 sm:pt-24">
        <div className="hero-card hero-card-green max-w-7xl mx-auto py-16 sm:py-20 px-6 sm:px-10">
          <div className="grain-overlay" aria-hidden="true" />
          <div className="relative max-w-2xl">
            <span className="badge-on-green mb-4">Our Work</span>
            <h1 className="text-5xl md:text-6xl font-bold font-poppins mb-4 mt-4 text-white">
              Projects
            </h1>
            <p className="text-white/85 text-lg">
              A look at what we&apos;ve shipped — real builds, real outcomes, shared with
              client permission.
            </p>
          </div>
        </div>
      </section>

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-studio max-w-xl mx-auto p-10 text-center"
          >
            <span className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center"><Hammer className="w-6 h-6 text-brand-600" strokeWidth={1.75} aria-hidden="true" /></span>
            <h2 className="text-2xl font-bold font-poppins text-ink-900 mb-3">
              Our case studies are coming soon
            </h2>
            <p className="text-ink-500 mb-8 leading-relaxed">
              We&apos;re putting together write-ups of recent work. In the meantime, tell
              us about your project and we&apos;ll show you examples relevant to it directly.
            </p>
            <Link href="/#contact" className="btn-pill-brand inline-flex">
              Start a Conversation
            </Link>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView={isVisible ? 'visible' : 'hidden'}
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {[...projects]
              .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99))
              .map((project) => {
                const detailHref = `/projects/view?slug=${encodeURIComponent(project.slug || project.id)}`;
                const host = project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : null;
                return (
                  <motion.div key={project.id} variants={itemVariants} className="h-full">
                    <div className="group card-studio card-studio-hover overflow-hidden h-full flex flex-col">
                      {/* Browser-framed screenshot */}
                      <Link href={detailHref} className="block p-3 pb-0">
                        <div className="rounded-t-2xl overflow-hidden border border-ink-100 border-b-0 bg-canvas">
                          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-ink-100 bg-white">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-brand-300" />
                            {host && (
                              <span className="ml-2 flex-1 truncate rounded-full bg-canvas border border-ink-100 px-3 py-0.5 text-[11px] text-ink-400">
                                {host}
                              </span>
                            )}
                          </div>
                          <div className="relative aspect-[2.1/1] overflow-hidden">
                            {project.coverImageUrl ? (
                              <img
                                src={project.coverImageUrl}
                                alt={`Screenshot of ${project.title}`}
                                loading="lazy"
                                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-brand-50 via-white to-sky-50 flex items-center justify-center">
                                <FolderKanban className="w-10 h-10 text-brand-500" strokeWidth={1.5} aria-hidden="true" />
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>

                      <div className="p-6 sm:p-7 flex flex-col flex-1 border-t border-ink-100">
                        {project.services?.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.services.map((ps) => (
                              <span key={ps.serviceId} className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">
                                {ps.service?.serviceName}
                              </span>
                            ))}
                          </div>
                        )}
                        <Link href={detailHref}>
                          <h3 className="text-xl sm:text-2xl font-bold font-display mb-2 text-ink-900 group-hover:text-brand-700 transition-colors duration-300">
                            {project.title}
                          </h3>
                        </Link>
                        <p className="text-ink-500 text-sm sm:text-base leading-relaxed mb-6 line-clamp-3">{project.summary}</p>

                        <div className="mt-auto flex flex-wrap items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-pill-brand !px-5 !py-2.5 text-sm"
                              aria-label={`Open a live preview of ${project.title} in a new tab`}
                            >
                              Live preview
                              <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            </a>
                          )}
                          <Link href={detailHref} className="btn-pill-ghost !px-5 !py-2.5 text-sm">
                            Case study
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
