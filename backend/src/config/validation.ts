import { z } from 'zod';
export const inquirySchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    email: z.email().max(254),
    subject: z.string().trim().min(2).max(160),
    message: z.string().trim().min(10).max(4000),
    privacy: z.literal(true),
    website: z.string().max(0),
    startedAt: z.number().int().positive(),
  })
  .strict();
export type Inquiry = z.infer<typeof inquirySchema>;
