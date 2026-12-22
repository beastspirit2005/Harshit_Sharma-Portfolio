import express from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health.js';
import { contactRouter } from './routes/contact.js';
import { githubRouter } from './routes/github.js';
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
      // local loopback dev/preview origins outside production, and *.vercel.app URLs.
      const isLocalLoopback =
        process.env.NODE_ENV !== 'production' &&
        /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || '');

      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        isLocalLoopback ||
        /^https:\/\/[^.]+\.vercel\.app$/.test(origin)
      ) {
        return callback(null, true);
      }
      const err = new Error('Origin not allowed by CORS');
      err.statusCode = 403;
      return callback(err);
    },
  })
);

app.use(express.json({ limit: '32kb' }));

app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);
app.use('/api/github', githubRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
