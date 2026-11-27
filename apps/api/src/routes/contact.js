import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { handleContact } from '../controllers/contactController.js';

export const contactRouter = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 10,                    // 10 requests per window
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, error: 'Too many requests. Please try again later.' },
});

contactRouter.post('/', limiter, handleContact);
