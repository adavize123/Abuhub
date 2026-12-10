/**
 * CORS Configuration Middleware
 * Handles Cross-Origin Resource Sharing
 */

import cors from 'cors';

// Allowed origins
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://127.0.0.1:3000',
  process.env.FRONTEND_URL,
  // Extra production origins, comma-separated, e.g.
  // CORS_ORIGINS=https://abuhub.web.app,https://abuhub.firebaseapp.com
  ...(process.env.CORS_ORIGINS || '').split(',').map((o) => o.trim()),
].filter(Boolean);

// CORS options
const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 3600,
};

export const corsMiddleware = cors(corsOptions);

export default corsMiddleware;
