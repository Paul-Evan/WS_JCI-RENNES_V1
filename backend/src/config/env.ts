import 'dotenv/config';
import { z } from 'zod';
const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  HOST: z.string().default('127.0.0.1'),
  ALLOWED_ORIGINS: z.string().default('http://127.0.0.1:5173,http://localhost:5173'),
  EMAIL_ENABLED: z.enum(['true', 'false']).default('false'),
  RESEND_API_KEY: z.string().optional(),
  CONTACT_FROM: z.string().optional(),
  CONTACT_TO: z.string().optional(),
});
export const env = schema.parse(process.env);
export const allowedOrigins = env.ALLOWED_ORIGINS.split(',').map((x) => new URL(x.trim()).origin);
export const emailConfigured =
  env.EMAIL_ENABLED === 'true' && Boolean(env.RESEND_API_KEY && env.CONTACT_FROM && env.CONTACT_TO);
