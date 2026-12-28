/**
 * Single Blog Post Page — v5
 * Navy header with category, Fraunces title and a mono meta row; optional
 * cover image overlapping the header; a readable 68ch article column.
 * Content is rendered as plain paragraphs (no raw HTML injection).
 */

'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { fetchBlogPostById } from '@/lib/api/client';
import StatsCTASection from '@/components/StatsCTASection';

const formatDate = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const readMinutes = (text = '') => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 200));

function BlogPostPageContent() {
  // Static export: the item comes from the query string (?id= / ?slug=),
  // so new content works without rebuilding the site.
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || searchParams.get('slug');
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!id) {
      setIsLoading(false);
      return;
    }
    fetchBlogPostById(id)
      .then((data) => mounted && setPost(data))
      .catch(() => mounted && setPost(null))
      .finally(() => mounted && setIsLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="bg-navy-band min-h-[50vh] pt-40" aria-busy="true">
        <div className="container-site max-w-3xl animate-pulse">
          <div className="h-4 w-28 bg-white/10 rounded mb-6" />
          <div className="h-12 bg-white/10 rounded mb-3" />
          <div className="h-12 w-2/3 bg-white/10 rounded" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-site pt-40 pb-20 text-center max-w-xl">
        <h1 className="heading-lg mb-4">Post not found</h1>
        <p className="lead mb-8">The article you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/blog" className="btn-pill-solid">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to the journal
        </Link>
      </div>
    );
  }

  const paragraphs = (post.content || '').split(/\n+/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <header className={`bg-navy-band tex-leaf text-white pt-[8.5rem] sm:pt-40 ${post.imageUrl ? 'pb-40 sm:pb-52' : 'pb-16 sm:pb-20'}`}>
        <div className="container-site max-w-[52rem]">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white mb-8">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Journal
          </Link>
          {post.category && <p className="eyebrow-on-navy mb-5">{post.category}</p>}
          <h1 className="text-[2.4rem] sm:text-[3.6rem] leading-[1.06] tracking-[-0.03em]">{post.title}</h1>
          <p className="mono flex flex-wrap gap-x-5 gap-y-1 text-[0.8rem] text-white/60 mt-6">
            <span>{post.author || 'Abuhub Team'}</span>
            <span>{formatDate(post.createdAt)}</span>
            <span>{readMinutes(post.content)} min read</span>
          </p>
        </div>
      </header>

      {post.imageUrl && (
        <div className="container-site max-w-[60rem] -mt-28 sm:-mt-36 relative z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.imageUrl} alt="" className="w-full aspect-[16/8] object-cover rounded-[22px] shadow-panel" />
        </div>
      )}

      <article className="container-site max-w-[44rem] py-16 sm:py-20">
        {post.excerpt && (
          <p className="font-serif-display !font-medium text-[1.45rem] leading-snug text-ink-900 mb-8">{post.excerpt}</p>
        )}
        <div className="space-y-6 text-[1.075rem] leading-[1.8] text-ink-600">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {Array.isArray(post.tags) && post.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-line" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag} className="mono text-[0.78rem] px-3 py-1.5 rounded-full bg-white border border-line text-ink-600">
                #{tag}
              </li>
            ))}
          </ul>
        )}

        <Link href="/blog" className="btn-pill-ghost mt-10">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> More articles
        </Link>
      </article>

      <StatsCTASection />
    </>
  );
}

// useSearchParams needs a Suspense boundary in a statically exported page
export default function BlogPostPage() {
  return (
    <Suspense fallback={null}>
      <BlogPostPageContent />
    </Suspense>
  );
}
