import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { inquiryController } from '../controllers/inquiries.js';
import { emailConfigured } from '../config/env.js';
export const api = Router();
api.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    version: '0.1.0',
    contactConfigured: emailConfigured,
    joinConfigured: emailConfigured,
    newsletterConfigured: false,
    analyticsEnabled: false,
  });
});
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    code: 'RATE_LIMITED',
    message: 'Trop de tentatives. Veuillez réessayer dans quinze minutes.',
  },
});
api.post('/contact', limiter, inquiryController('contact'));
api.post('/join', limiter, inquiryController('join'));
api.use((_req, res) => {
  res.status(404).json({ code: 'NOT_FOUND', message: 'Route API introuvable.' });
});
