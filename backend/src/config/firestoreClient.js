/**
 * Firestore Client
 * Initializes the Firebase Admin SDK and exposes a Firestore handle.
 *
 * Replaces prismaClient.js as the data-access entry point. Server-only
 * access via the Admin SDK (never from the browser), so Firestore security
 * rules are not required here — the Express middleware chain in
 * authMiddleware.js is still what enforces who can read/write what, exactly
 * as it did against Prisma/SQLite.
 *
 * Local development talks to the Firestore emulator when
 * FIRESTORE_EMULATOR_HOST is set (see backend/.env.example); deployed Cloud
 * Functions auto-detect their project and credentials from the runtime
 * environment, so no credentials file is needed in either case.
 *
 * Uses firebase-admin's modular imports (firebase-admin/app,
 * firebase-admin/firestore) rather than the old `import admin from
 * 'firebase-admin'` default-namespace style — v12+ restructured the
 * package's exports so the default import no longer carries `.apps`/
 * `.firestore()` directly.
 */

import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

if (!getApps().length) {
  initializeApp({
    projectId: process.env.GOOGLE_CLOUD_PROJECT || 'abuhub-dev',
  });
}

export const db = getFirestore();
export default db;

/**
 * Current ISO-8601 timestamp. Every date field in this schema is stored as
 * a plain ISO string rather than a Firestore Timestamp — it sorts
 * correctly with orderBy, and (unlike Timestamp) serializes to JSON exactly
 * the same way Prisma's Date fields used to, so API response shapes don't
 * change for the frontend.
 */
export const nowISO = () => new Date().toISOString();
