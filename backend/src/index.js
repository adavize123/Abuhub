/**
 * Cloud Functions Entry Point
 * Deployment target (see firebase.json: functions.source = "backend",
 * backend/package.json: "main" = "src/index.js"). Wraps the same Express
 * app used locally (src/app.js) in a single HTTPS function — the Functions
 * runtime owns the HTTP server, so this file never calls `.listen()`.
 *
 * dotenv isn't used here: Cloud Functions config comes from the deployed
 * environment (see `firebase functions:config:set` / .env.<project-id>
 * files per the Firebase CLI's own convention), not a local .env file.
 */

import { onRequest } from 'firebase-functions/v2/https';
import app from './app.js';

export const api = onRequest({ region: 'europe-west1' }, app);
