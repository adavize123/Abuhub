/**
 * Blog Listing Page — v5
 * Navy header, category filter chips, and article cards with Fraunces
 * titles and a mono meta row.
 */

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fetchBlogPosts } from '@/lib/api/client';
import PageHeader from '@/components/PageHeader';
import BrandMark from '@/components/BrandMark';

const CATEGORIES = ['all', 'Web Development', 'App Development', 'Data Analysis', 'AI Training'];

export const formatDate = (d, month = 'short') =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric' }) : '';
export const readMinutes = (text = '') => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 200));

function Skeleton() {
  return (
    <div className="card-studio overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-canvas-2" />
      <div className="p-6">
        <div className="h-3 w-24 bg-canvas-2 rounded mb-4" />
        <div className="h-6 bg-canvas-2 rounded mb-2" />
        <div className="h-6 bg-canvas-2 rounded w-2/3" />
      </div>
    </div>
  );
}

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    const params = { status: 'published', sort: sortOrder, limit: 20 };
    if (category !== 'all') params.category = category;
    fetchBlogPosts(params)
      .then((data) => mounted && setPosts(data || []))
      .catch(() => mounted && setPosts([]))
      .finally(() => mounted && setIsLoading(false));
    return () => {
      mounted = false;
    };
  }, [category, sortOrder]);

  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Notes from the studio."
        lead="Practical articles on web, AI, data and building digital products people actually use."
      />

      <section className="section !pt-14" aria-label="Articles">
        <div className="container-site">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-10">
            <div className="flex gap-2 flex-wrap" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={`h-10 px-4 rounded-full text-sm font-medium border transition-colors ${
                    category === cat ? 'bg-navy border-navy text-white' : 'bg-white border-line text-ink-600 hover:border-ink-400 hover:text-ink-900'
                  }`}
                >
                  {cat === 'all' ? 'All posts' : cat}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-500">
              <span className="sr-only sm:not-sr-only">Sort</span>
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="input-studio !w-auto !py-2 text-sm">
                <option value="desc">Newest first</option>
                <option value="asc">Oldest first</option>
              </select>
            </label>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="card-studio p-12 text-center">
              <p className="font-serif-display text-2xl text-ink-900 mb-2">Nothing here yet.</p>
              <p className="text-ink-500">No posts in this category. Check back soon.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
              {posts.map((post, i) => (
                <motion.article
                  key={post.id}
                  {...(reduceMotion
                    ? {}
                    : {
                        initial: { opacity: 0, y: 16 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: true, amount: 0.2 },
                        transition: { duration: 0.45, delay: (i % 3) * 0.06 },
                      })}
                >
                  <Link
                    href={`/blog/post?id=${encodeURIComponent(post.slug || post.id)}`}
                    className="group card-studio card-studio-hover overflow-hidden h-full flex flex-col"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-navy tex-leaf grid place-items-center">
                      {post.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.imageUrl}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <BrandMark onDark className="w-14 h-12 opacity-90" />
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      {post.category && <span className="pill-mint self-start mb-3">{post.category}</span>}
                      <h2 className="text-[1.45rem] leading-snug text-ink-900 group-hover:text-brand-700 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-ink-500 text-[0.94rem] mt-2 line-clamp-2 flex-1">
                        {post.excerpt || (post.content || '').slice(0, 120)}
                      </p>
                      <div className="mono flex items-center justify-between text-[0.75rem] text-ink-400 mt-5 pt-4 border-t border-line">
                        <span>{formatDate(post.createdAt)}</span>
                        <span>{readMinutes(post.content)} min read</span>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                        Read article <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
