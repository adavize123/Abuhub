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

import { readFileSync } from 'node:fs';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

/**
 * Project id resolution, in order:
 *  1. GOOGLE_CLOUD_PROJECT, if set explicitly.
 *  2. The `project_id` inside the service-account key that
 *     GOOGLE_APPLICATION_CREDENTIALS points at (production on Render), so a
 *     forgotten env var can't silently send queries to the wrong project.
 *  3. 'abuhub-dev' — only meaningful against the local Firestore emulator.
 */
function resolveProjectId() {
  if (process.env.GOOGLE_CLOUD_PROJECT) return process.env.GOOGLE_CLOUD_PROJECT;
  const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (keyPath) {
    try {
      const { project_id: id } = JSON.parse(readFileSync(keyPath, 'utf8'));
      if (id) return id;
    } catch (err) {
      console.error(`Could not read project id from ${keyPath}: ${err.message}`);
    }
  }
  return 'abuhub-dev';
}

export const projectId = resolveProjectId();

if (!getApps().length) {
  initializeApp({ projectId });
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
