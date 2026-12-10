/**
 * Express App Factory
 * Builds and configures the Express app with no side effects (no
 * `.listen()`, no DB connection call) so it can be reused by both:
 *  - src/server.js — the local-dev entry point, which calls `.listen()`
 *  - src/index.js  — the Cloud Functions entry point, which wraps this
 *    app in `functions.https.onRequest(app)`; the Functions runtime owns
 *    the HTTP server lifecycle, so this file must never call `.listen()`.
 *
 * Firestore (via firebase-admin) needs no explicit "connect" step the way
 * Prisma did — admin.initializeApp() in firestoreClient.js is enough.
 */

import express from 'express';
import 'express-async-errors';
import { corsMiddleware } from './middleware/corsHandler.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import testimonialRoutes from './routes/testimonialRoutes.js';
import projectRoutes from './routes/projectRoutes.js';

const app = express();

// ============================================
// MIDDLEWARE
// ============================================

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(corsMiddleware);

// Serve uploaded files statically (local dev only — in Cloud Functions,
// uploads go to Cloudinary via a /tmp staging path, never served from here)
app.use('/uploads', express.static('uploads'));

// ============================================
// ROUTES
// ============================================

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ABUHUB API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/projects', projectRoutes);

app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ABUHUB API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      blog: '/api/blog',
      contact: '/api/contact',
      services: '/api/services',
      testimonials: '/api/testimonials',
      projects: '/api/projects',
      health: '/health',
    },
  });
});

// ============================================
// ERROR HANDLING
// ============================================

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
