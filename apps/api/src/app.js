import express from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health.js';
import { contactRouter } from './routes/contact.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

app.set('trust proxy', 1);

const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no origin (server-to-server, curl), exact matches,
      // and any *.vercel.app subdomain (covers all Vercel preview + production URLs).
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/[^.]+\.vercel\.app$/.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
  })
);

app.use(express.json({ limit: '32kb' }));

app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
