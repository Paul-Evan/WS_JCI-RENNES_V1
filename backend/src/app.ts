import express from 'express';
import compression from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { allowedOrigins } from './config/env.js';
import { api } from './routes/api.js';
import { errorHandler } from './middleware/errors.js';
export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(compression({ threshold: 1024 }));
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:'],
          fontSrc: ["'self'"],
          connectSrc: ["'self'"],
          frameSrc: ['https://www.helloasso.com'],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          frameAncestors: ["'none'"],
          upgradeInsecureRequests: null,
        },
      },
      strictTransportSecurity: false,
    }),
  );
  app.use((_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });
  app.use('/api', (req, res, next) => {
    const origin = req.get('origin');
    if (origin && !allowedOrigins.includes(origin)) {
      res.status(403).json({ code: 'ORIGIN_NOT_ALLOWED', message: 'Origine non autorisée.' });
      return;
    }
    next();
  });
  app.use(
    '/api',
    cors({ origin: allowedOrigins, methods: ['GET', 'POST'], allowedHeaders: ['Content-Type'] }),
    rateLimit({ windowMs: 60000, limit: 100, standardHeaders: 'draft-8', legacyHeaders: false }),
    express.json({ limit: '16kb' }),
    api,
  );
  const directory = resolve('dist');
  if (existsSync(directory)) {
    const paths = JSON.parse(
      readFileSync(join(directory, 'route-manifest.json'), 'utf8'),
    ) as string[];
    app.use('/assets/brand', express.static(join(directory, 'assets/brand'), { maxAge: '1d' }));
    app.use(
      '/assets',
      express.static(join(directory, 'assets'), { maxAge: '1y', immutable: true }),
    );
    app.use('/images', express.static(join(directory, 'images'), { maxAge: '1d' }));
    app.get(['/robots.txt', '/sitemap.xml'], (req, res) => {
      res.sendFile(join(directory, req.path));
    });
    app.use((req, res, next) => {
      if (req.method !== 'GET') return next();
      const path = req.path.replace(/\/$/, '') || '/';
      if (paths.includes(path)) {
        res.sendFile(join(directory, path === '/' ? 'index.html' : path.slice(1) + '/index.html'));
        return;
      }
      res.status(404).sendFile(join(directory, '404.html'));
    });
  }
  app.use((_req, res) => {
    res.status(404).json({ code: 'NOT_FOUND' });
  });
  app.use(errorHandler);
  return app;
}
