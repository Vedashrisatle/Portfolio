import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet());

const allowed = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
      if (!origin) return cb(null, true);

      // Allow configured origins, Vercel deployments, and local dev
      if (
        allowed.includes(origin) ||
        origin.endsWith('.vercel.app') ||
        origin.includes('localhost') ||
        origin.includes('127.0.0.1')
      ) {
        return cb(null, true);
      }

      return cb(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

// Health check endpoints
const healthHandler = (req, res) => res.json({ status: 'ok', time: new Date().toISOString() });
app.get('/api/health', healthHandler);
app.get('/health', healthHandler);
app.get('/api', (req, res) => res.json({ status: 'ok', message: 'Vedashri Portfolio API is running' }));

// Route handlers mounted on /api and root fallback
app.use('/api/auth', authRoutes);
app.use('/auth', authRoutes);

app.use('/api/public', publicRoutes);
app.use('/public', publicRoutes);

app.use('/api/admin', adminRoutes);
app.use('/admin', adminRoutes);

// Error handlers
app.use(notFound);
app.use(errorHandler);

export default app;
