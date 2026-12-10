/**
 * One-time data migration: SQLite (via Prisma) -> Firestore (via Admin SDK)
 *
 * Run once, after setting GOOGLE_CLOUD_PROJECT (and FIRESTORE_EMULATOR_HOST
 * for a dry run against the local emulator) in backend/.env:
 *
 *   npm run migrate:firestore
 *
 * Only migrates the 5 pre-existing models that actually have data
 * (User, BlogPost, Contact, Service, Testimonial). The 11 Phase-1 models
 * (Business, Project, SupportRequest, etc.) have zero rows in SQLite as of
 * this migration — nothing to carry over for those; they start fresh
 * directly in Firestore.
 *
 * Idempotent: uses the same document id as the SQLite row's `id` (so
 * re-running overwrites with the same ids rather than duplicating), and
 * skips a collection entirely if it already has any documents, so this is
 * safe to re-run accidentally.
 */

// Env vars come from `node --env-file=.env` (see the migrate:firestore
// script in package.json) — see src/server.js for why dotenv.config()
// itself is unreliable here given ESM's import-hoisting order.
import prisma from '../src/config/prismaClient.js';
import { db } from '../src/config/firestoreClient.js';

const toISO = (date) => (date ? new Date(date).toISOString() : null);

const BATCH_LIMIT = 450; // Firestore batches cap at 500 writes; stay under it

const writeAll = async (collectionName, rows, mapRow) => {
  const existing = await db.collection(collectionName).limit(1).get();
  if (!existing.empty) {
    console.log(`SKIP ${collectionName}: already has documents (safe re-run guard)`);
    return 0;
  }

  let written = 0;
  for (let i = 0; i < rows.length; i += BATCH_LIMIT) {
    const chunk = rows.slice(i, i + BATCH_LIMIT);
    const batch = db.batch();
    chunk.forEach((row) => {
      const { id, data } = mapRow(row);
      batch.set(db.collection(collectionName).doc(id), data);
    });
    await batch.commit();
    written += chunk.length;
  }
  console.log(`OK ${collectionName}: migrated ${written} document(s)`);
  return written;
};

const run = async () => {
  console.log(`Migrating SQLite -> Firestore (project: ${process.env.GOOGLE_CLOUD_PROJECT || 'abuhub-dev'})`);
  if (process.env.FIRESTORE_EMULATOR_HOST) {
    console.log(`Using Firestore emulator at ${process.env.FIRESTORE_EMULATOR_HOST}`);
  } else {
    console.log('WARNING: FIRESTORE_EMULATOR_HOST is not set — this will write to a REAL Firestore project.');
  }

  const users = await prisma.user.findMany();
  await writeAll('users', users, (u) => ({
    id: u.id,
    data: {
      email: u.email,
      password: u.password,
      firstName: u.firstName,
      lastName: u.lastName,
      profileImage: u.profileImage ?? null,
      bio: u.bio ?? '',
      role: u.role,
      isActive: u.isActive,
      isEmailVerified: u.isEmailVerified,
      emailVerificationToken: u.emailVerificationToken ?? null,
      emailVerificationExpires: toISO(u.emailVerificationExpires),
      passwordResetToken: u.passwordResetToken ?? null,
      passwordResetExpires: toISO(u.passwordResetExpires),
      lastLogin: toISO(u.lastLogin),
      loginAttempts: u.loginAttempts,
      lockUntil: toISO(u.lockUntil),
      createdAt: toISO(u.createdAt),
      updatedAt: toISO(u.updatedAt),
    },
  }));

  const posts = await prisma.blogPost.findMany();
  await writeAll('blogPosts', posts, (p) => ({
    id: p.id,
    data: {
      title: p.title,
      slug: p.slug ?? null,
      content: p.content,
      imageUrl: p.imageUrl ?? null,
      imagePublicId: p.imagePublicId ?? null,
      category: p.category,
      status: p.status,
      author: p.author,
      excerpt: p.excerpt ?? null,
      tags: p.tags ? JSON.parse(p.tags) : [],
      readCount: p.readCount,
      createdAt: toISO(p.createdAt),
      updatedAt: toISO(p.updatedAt),
    },
  }));

  const contacts = await prisma.contact.findMany();
  await writeAll('contacts', contacts, (c) => ({
    id: c.id,
    data: {
      name: c.name,
      email: c.email,
      phone: c.phone ?? null,
      serviceInterested: c.serviceInterested,
      message: c.message,
      isRead: c.isRead,
      isReplied: c.isReplied,
      createdAt: toISO(c.createdAt),
      updatedAt: toISO(c.updatedAt),
    },
  }));

  const services = await prisma.service.findMany();
  await writeAll('services', services, (s) => ({
    id: s.id,
    data: {
      serviceName: s.serviceName,
      description: s.description,
      shortDescription: s.shortDescription ?? null,
      imageUrl: s.imageUrl ?? null,
      imagePublicId: s.imagePublicId ?? null,
      icon: s.icon,
      pricing: s.pricing,
      isActive: s.isActive,
      displayOrder: s.displayOrder,
      createdAt: toISO(s.createdAt),
      updatedAt: toISO(s.updatedAt),
    },
  }));

  const testimonials = await prisma.testimonial.findMany();
  await writeAll('testimonials', testimonials, (t) => ({
    id: t.id,
    data: {
      name: t.name,
      role: t.role ?? null,
      quote: t.quote,
      avatarUrl: t.avatarUrl ?? null,
      isPublished: t.isPublished,
      createdAt: toISO(t.createdAt),
      updatedAt: toISO(t.updatedAt),
    },
  }));

  console.log('\nDone. Verify with the Firestore emulator UI or `firebase firestore:indexes` on the real project.');
  await prisma.$disconnect();
};

run().catch(async (err) => {
  console.error('Migration failed:', err);
  await prisma.$disconnect();
  process.exit(1);
});
