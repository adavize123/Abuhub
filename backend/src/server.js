/**
 * Local Development Server
 * Starts the Express app (src/app.js) standing alone with `.listen()`.
 * Not used in production — Cloud Functions uses src/index.js instead,
 * which wraps the same app without binding a port itself.
 *
 * Env vars are loaded via Node's native `--env-file=.env` flag (see the
 * "dev"/"start" scripts in package.json), not the `dotenv` package here.
 * `dotenv.config()` called at this point in the file would run too late:
 * ESM hoists `import app from './app.js'` (and everything it transitively
 * pulls in, including firestoreClient.js) to evaluate *before* any of this
 * file's own statements — so by the time `dotenv.config()` would run here,
 * firebase-admin's getFirestore() has already locked in its connection
 * settings without FIRESTORE_EMULATOR_HOST, and it's too late to change.
 * --env-file loads the environment before the process even begins
 * evaluating this module, which sidesteps the ordering problem entirely.
 */

import app from './app.js';
import { projectId } from './config/firestoreClient.js';

const PORT = process.env.PORT || 5000;

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`✓ ABUHUB API Server running on port ${PORT}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`✓ Data store: Firestore (project: ${projectId})`);
    console.log(`✓ Base URL: http://localhost:${PORT}`);
    console.log(`${'='.repeat(50)}\n`);
  });
};

process.on('SIGTERM', () => {
  console.log('\n⚠ SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n⚠ SIGINT received, shutting down gracefully...');
  process.exit(0);
});

startServer();

export default app;
